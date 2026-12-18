import { useEffect, useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { RecordingPresets, requestRecordingPermissionsAsync, setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus, useAudioRecorder, useAudioRecorderState } from 'expo-audio';
import { Pressable, Text, View } from 'react-native';
import { setVoice, VoiceNote } from '../../lib/journey';
import { getRecording, removeRecording, saveRecording } from '../../lib/snapshot-audio';
import { flowStyles } from './Flow';
import { palette } from '../../theme/journey';

function duration(milliseconds: number) {
  const seconds = Math.floor(milliseconds / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export function SnapshotVoice({ value }: { value: VoiceNote | null }) {
  const recorder = useAudioRecorder(RecordingPresets.LOW_QUALITY);
  const recording = useAudioRecorderState(recorder, 200);
  const player = useAudioPlayer(null);
  const playback = useAudioPlayerStatus(player);
  const [working, setWorking] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!value) {
      setHasAudio(false);
      return;
    }
    let cancelled = false;
    let uri: string | null = null;
    getRecording(value.nativeUri).then((recordingUri) => {
      uri = recordingUri;
      if (cancelled) {
        if (uri?.startsWith('blob:')) URL.revokeObjectURL(uri);
        return;
      }
      if (uri) player.replace(uri);
      else setError('The previous recording could not be found.');
      setHasAudio(Boolean(uri));
    }).catch(() => { if (!cancelled) setError('The recording could not be opened.'); });

    return () => {
      cancelled = true;
      if (uri?.startsWith('blob:')) URL.revokeObjectURL(uri);
    };
  }, [player, value]);

  async function start() {
    setWorking(true);
    setError('');
    try {
      const permission = await requestRecordingPermissionsAsync();
      if (!permission.granted) {
        setError('Allow microphone access to record a voice note.');
        return;
      }
      await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
      await recorder.prepareToRecordAsync();
      recorder.record();
    } catch {
      await setAudioModeAsync({ allowsRecording: false }).catch(() => {});
      setError('Recording couldn’t start. Check microphone access and try again.');
    } finally {
      setWorking(false);
    }
  }

  async function stop() {
    setWorking(true);
    try {
      const durationMillis = recording.durationMillis;
      await recorder.stop();
      const uri = recorder.uri;
      if (!uri) throw new Error('Missing recording');
      const nativeUri = await saveRecording(uri);
      setVoice({ durationMillis, nativeUri });
    } catch {
      setError('The recording couldn’t be saved. Try again.');
    } finally {
      await setAudioModeAsync({ allowsRecording: false }).catch(() => {});
      setWorking(false);
    }
  }

  async function discard() {
    setWorking(true);
    setError('');
    try {
      player.pause();
      await removeRecording(value?.nativeUri);
      setVoice(null);
    } catch {
      setError('The recording couldn’t be deleted. Try again.');
    } finally {
      setWorking(false);
    }
  }

  return (
    <View style={flowStyles.block}>
      <Text style={flowStyles.label}>Voice note (optional)</Text>
      <Text style={flowStyles.body}>What stands out about where you are right now?</Text>
      {error ? <Text accessibilityRole="alert" style={flowStyles.error}>{error}</Text> : null}
      <View style={flowStyles.chipRow}>
        {recording.isRecording ? (
          <Pressable accessibilityRole="button" disabled={working} onPress={stop} style={flowStyles.chip}>
            <Text style={flowStyles.chipText}>Stop & save · {duration(recording.durationMillis)}</Text>
          </Pressable>
        ) : value && hasAudio ? (
          <>
            <Pressable accessibilityRole="button" onPress={async () => {
              if (playback.playing) player.pause();
              else {
                if (playback.didJustFinish || (playback.duration > 0 && playback.currentTime >= playback.duration)) await player.seekTo(0);
                player.play();
              }
            }} style={flowStyles.chip}>
              <Text style={flowStyles.chipText}>{playback.playing ? 'Pause' : 'Play'} voice note · {duration(value.durationMillis)}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" disabled={working} onPress={discard} style={flowStyles.chip}>
              <Text style={flowStyles.chipText}>Delete</Text>
            </Pressable>
          </>
        ) : (
          <Pressable accessibilityRole="button" disabled={working} onPress={start} style={[flowStyles.chip, { flexDirection: 'row', gap: 8 }]}>
            <Feather name="mic" color={palette.primary} size={17} />
            <Text style={flowStyles.chipText}>{working ? 'Please wait…' : 'Record a voice note'}</Text>
          </Pressable>
        )}
      </View>
      <Text style={flowStyles.body}>Your responses stay on this device.</Text>
    </View>
  );
}
