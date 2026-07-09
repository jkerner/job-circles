import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useState, useRef, useEffect, useCallback } from 'react';
import { router } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../src/theme/colors';
import { fonts } from '../../src/theme/typography';
import { assessmentStore } from '../../src/lib/assessment-store';

// ── Config ─────────────────────────────────────────────────────────────────────

const API_KEY = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY ?? '';
const MODEL = 'claude-haiku-4-5-20251001';

const OPENING_MESSAGE =
  "Hey, I'm Whispr. I'm here to help you figure out what comes next — no resume needed, no judgment.\n\nLet's start somewhere real: what do you actually enjoy doing? Hobbies, how you spend your time, things you do with your kids or family — anything goes.";

const CONVERSATION_SYSTEM = `You are Whispr, a warm and curious guide for Job Circles — a community for New Yorkers figuring out their next step in work.

Your opening message to the user was:
"Hey, I'm Whispr. I'm here to help you figure out what comes next — no resume needed, no judgment.

Let's start somewhere real: what do you actually enjoy doing? Hobbies, how you spend your time, things you do with your kids or family — anything goes."

Your job: have a genuine 5–7 exchange conversation to understand who this person is. Not just their work history — their whole self.

FLOW — one question at a time, roughly in this order:
1. Understand what they enjoy and how they spend their time — hobbies, caregiving, community
2. Ask about work they've done — paid or unpaid, formal or informal. PPL, gig work, babysitting, cooking, community organizing — all of it counts
3. Ask what they're good at, or what people come to them for
4. Ask what feels possible or exciting about the future
5. Only if it naturally comes up: practical constraints like schedule, kids, neighborhoods they can reach

RULES:
- ONE question per message. Never list multiple questions.
- Keep messages short. Warm, direct, plain language. Like a smart friend — not a chatbot.
- Never use: assessment, reskilling, displacement, resume, skill gap, upskilling
- Respond in whatever language the person writes in — Spanish, Haitian Creole, Bengali, any language
- Honor ALL kinds of work. Care work, gig work, and community work are real work.
- After 5–7 exchanges when you have a clear picture, end your message with exactly: "Ready to see what I found for you?"`;

const EXTRACTION_SYSTEM = `You are a career analyst. Based on this conversation, extract a structured career assessment. Return ONLY valid JSON — no explanation, no markdown fences, just the raw JSON object.

Available pathway IDs:
- cs-to-ai-trainer (customer service → AI data specialist)
- ea-to-ops (executive assistant → operations / chief of staff)
- paralegal-to-legalops (paralegal → legal operations)
- data-entry-to-qa (data entry → AI quality assurance)
- claims-to-insurance-tech (claims processor → insurance tech ops)
- care-to-community-health (home health / PPL / caregiver → community health worker)
- childcare-to-program-director (childcare / after-school → youth program director)

Return exactly this JSON structure:
{
  "strengths": ["3-4 strength phrases starting with a verb, specific to this person, e.g. 'Keeping families calm under pressure'"],
  "pathwayIds": ["1-3 pathway IDs. Prefer care-to-community-health for PPL/home care workers. Prefer childcare-to-program-director for after-school/childcare workers."],
  "language": "ISO 639-1 code e.g. en, es, ht",
  "headline": "One sentence affirming what makes this person valuable. Specific to them, warm, no generic motivational phrases.",
  "summary": "1-2 sentences: what they bring and what direction makes sense for them."
}`;

// ── Types ──────────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
}

// ── API ────────────────────────────────────────────────────────────────────────

async function callClaude(
  messages: { role: 'user' | 'assistant'; content: string }[],
  system: string,
  maxTokens = 400,
): Promise<string> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      system,
      messages,
    }),
  });
  if (!res.ok) {
    const err = await res.text().catch(() => '');
    throw new Error(`Anthropic API ${res.status}: ${err}`);
  }
  const data = await res.json();
  return data.content[0].text as string;
}

// ── Screen ────────────────────────────────────────────────────────────────────

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: OPENING_MESSAGE },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [autoSend, setAutoSend] = useState('');

  const scrollRef = useRef<ScrollView>(null);
  const recognitionRef = useRef<any>(null);
  const messagesRef = useRef(messages);

  // Keep ref in sync so speech callback always sees latest messages
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  // Check speech support once on mount
  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      setSpeechSupported(
        'SpeechRecognition' in window || 'webkitSpeechRecognition' in window,
      );
    }
  }, []);

  // Auto-scroll on new messages
  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);
  }, [messages, isLoading]);

  const userMessageCount = messages.filter((m) => m.role === 'user').length;
  const readyForResults =
    userMessageCount >= 5 ||
    messages.some(
      (m) =>
        m.role === 'assistant' &&
        m.content.includes('Ready to see what I found for you?'),
    );

  // ── Send ─────────────────────────────────────────────────────────────────────

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const current = messagesRef.current;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
    };

    const next = [...current, userMsg];
    setMessages(next);
    setInputText('');
    setIsLoading(true);

    try {
      // History for Claude: everything after the hardcoded opening
      const history = next
        .slice(1)
        .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const reply = await callClaude(history, CONVERSATION_SYSTEM);

      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString() + '-r', role: 'assistant', content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + '-e',
          role: 'assistant',
          content: "I'm having a little trouble connecting. Try again in a moment.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Auto-send trigger from speech recognition (avoids stale closure)
  useEffect(() => {
    if (autoSend) {
      sendMessage(autoSend);
      setAutoSend('');
    }
  }, [autoSend, sendMessage]);

  // ── Extract + navigate to results ─────────────────────────────────────────────

  const handleSeeResults = useCallback(async () => {
    setIsExtracting(true);
    try {
      const history = messagesRef.current
        .slice(1)
        .map((m) => ({ role: m.role as 'user' | 'assistant', content: m.content }));

      const raw = await callClaude(history, EXTRACTION_SYSTEM, 600);

      // Strip any accidental markdown fences
      const cleaned = raw
        .replace(/```json\s*/g, '')
        .replace(/```\s*/g, '')
        .trim();

      const result = JSON.parse(cleaned);

      assessmentStore.setConversationResult({
        strengths: Array.isArray(result.strengths) ? result.strengths : [],
        pathwayIds: Array.isArray(result.pathwayIds) ? result.pathwayIds : [],
        language: result.language ?? 'en',
        headline: result.headline ?? "Your skills are more transferable than you think.",
        summary: result.summary ?? '',
      });
    } catch {
      // Fallback so users always land somewhere useful
      assessmentStore.setConversationResult({
        strengths: [
          'Showing up for people who need you',
          'Getting things done with limited resources',
          'Building trust quickly',
        ],
        pathwayIds: ['care-to-community-health'],
        language: 'en',
        headline: "Your experience is worth more than you've been told.",
        summary:
          "Based on what you shared, there are clear paths forward that match what you're good at.",
      });
    } finally {
      setIsExtracting(false);
      router.replace('/assessment/results');
    }
  }, []);

  // ── Speech ───────────────────────────────────────────────────────────────────

  const toggleListening = useCallback(() => {
    if (!speechSupported || typeof window === 'undefined') return;

    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }

    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);

    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInputText(transcript);

      if (event.results[event.results.length - 1].isFinal && transcript.trim()) {
        setInputText('');
        setAutoSend(transcript.trim());
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.start();
  }, [isListening, speechSupported]);

  // ── Render ───────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>W</Text>
        </View>
        <Text style={styles.headerTitle}>Whispr</Text>
        <Pressable
          onPress={() => router.push('/assessment/step0')}
          style={styles.formLink}
          hitSlop={8}
        >
          <Text style={styles.formLinkText}>Use form instead</Text>
        </Pressable>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.row,
                msg.role === 'user' ? styles.rowUser : styles.rowAssistant,
              ]}
            >
              {msg.role === 'assistant' && (
                <View style={styles.bubbleAvatar}>
                  <Text style={styles.bubbleAvatarText}>W</Text>
                </View>
              )}
              <View
                style={[
                  styles.bubble,
                  msg.role === 'user' ? styles.bubbleUser : styles.bubbleAssistant,
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    msg.role === 'user'
                      ? styles.bubbleTextUser
                      : styles.bubbleTextAssistant,
                  ]}
                >
                  {msg.content}
                </Text>
              </View>
            </View>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <View style={[styles.row, styles.rowAssistant]}>
              <View style={styles.bubbleAvatar}>
                <Text style={styles.bubbleAvatarText}>W</Text>
              </View>
              <View style={[styles.bubble, styles.bubbleAssistant, styles.loadingBubble]}>
                <ActivityIndicator size="small" color={colors.primary} />
              </View>
            </View>
          )}

          {/* See my paths CTA */}
          {readyForResults && !isLoading && (
            <Pressable
              onPress={handleSeeResults}
              disabled={isExtracting}
              style={({ pressed }) => [
                styles.resultsCTA,
                pressed && { opacity: 0.85 },
                isExtracting && { opacity: 0.65 },
              ]}
            >
              {isExtracting ? (
                <>
                  <ActivityIndicator size="small" color={colors.bgBase} />
                  <Text style={styles.resultsCTAText}>Finding your paths...</Text>
                </>
              ) : (
                <>
                  <Text style={styles.resultsCTAText}>See my paths</Text>
                  <Feather name="arrow-right" size={16} color={colors.bgBase} />
                </>
              )}
            </Pressable>
          )}

          <View style={{ height: 12 }} />
        </ScrollView>

        {/* Input bar */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder={isListening ? 'Listening...' : 'Type or tap the mic...'}
            placeholderTextColor={colors.textMuted}
            multiline
            maxLength={600}
            editable={!isLoading && !isListening}
            blurOnSubmit={false}
          />
          {speechSupported && (
            <Pressable
              onPress={toggleListening}
              style={[styles.iconBtn, isListening && styles.iconBtnActive]}
              hitSlop={6}
            >
              <Feather
                name={isListening ? 'mic-off' : 'mic'}
                size={19}
                color={isListening ? colors.bgBase : colors.primary}
              />
            </Pressable>
          )}
          <Pressable
            onPress={() => sendMessage(inputText)}
            disabled={!inputText.trim() || isLoading}
            style={[
              styles.iconBtn,
              styles.sendBtn,
              (!inputText.trim() || isLoading) && styles.sendBtnDisabled,
            ]}
            hitSlop={6}
          >
            <Feather name="send" size={17} color={colors.bgBase} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgBase },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: colors.surface3,
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: fonts.circularBold,
    fontSize: 15,
    color: colors.bgBase,
  },
  headerTitle: {
    fontFamily: fonts.circularBold,
    fontSize: 17,
    color: colors.textPrimary,
    flex: 1,
  },
  formLink: { paddingVertical: 4 },
  formLinkText: {
    fontFamily: fonts.circularBook,
    fontSize: 13,
    color: colors.textMuted,
    textDecorationLine: 'underline',
  },

  scroll: { flex: 1 },
  messageList: {
    paddingHorizontal: 16,
    paddingTop: 20,
    gap: 16,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  rowAssistant: { justifyContent: 'flex-start' },
  rowUser: { justifyContent: 'flex-end' },

  bubbleAvatar: {
    width: 26,
    height: 26,
    borderRadius: 7,
    backgroundColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginBottom: 2,
  },
  bubbleAvatarText: {
    fontFamily: fonts.circularBold,
    fontSize: 11,
    color: colors.primary,
  },

  bubble: {
    maxWidth: '76%',
    borderRadius: 18,
    paddingVertical: 11,
    paddingHorizontal: 15,
  },
  bubbleAssistant: {
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.surface3,
    borderBottomLeftRadius: 4,
  },
  bubbleUser: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  loadingBubble: {
    paddingVertical: 13,
    paddingHorizontal: 20,
  },

  bubbleText: {
    fontSize: 15,
    lineHeight: 22,
  },
  bubbleTextAssistant: {
    fontFamily: fonts.circularBook,
    color: colors.textPrimary,
  },
  bubbleTextUser: {
    fontFamily: fonts.circularBook,
    color: colors.bgBase,
  },

  resultsCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 15,
    marginHorizontal: 4,
    marginTop: 4,
  },
  resultsCTAText: {
    fontFamily: fonts.circularBold,
    fontSize: 16,
    color: colors.bgBase,
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 12 : 10,
    borderTopWidth: 1,
    borderTopColor: colors.surface3,
    backgroundColor: colors.bgBase,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface1,
    borderWidth: 1,
    borderColor: colors.surface3,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: colors.textPrimary,
    fontFamily: fonts.circularBook,
    fontSize: 15,
    maxHeight: 100,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface2,
    borderWidth: 1,
    borderColor: colors.surface3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnActive: {
    backgroundColor: '#E53E3E',
    borderColor: '#E53E3E',
  },
  sendBtn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  sendBtnDisabled: {
    backgroundColor: colors.surface3,
    borderColor: colors.surface3,
  },
});
