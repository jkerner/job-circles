import { useState } from 'react';
import { Asset } from 'expo-asset';
import * as Sharing from 'expo-sharing';
import { Platform, Pressable, Text, View } from 'react-native';
import { Flow, flowStyles } from '../../src/components/journey/Flow';
import { journeyFonts, palette } from '../../src/theme/journey';

const worksheets = [
  'My Why', 'Core Values', 'Dream Building', 'State', 'Well-being Map',
  'Spotlight Bright Spots', 'Life Timeline', 'Career', 'Change the Narrative',
  'Capital Mix Map', 'The Method', 'Facing Your Fears', 'The Anatomy of Results',
  'My Way Forward', 'Quiet Observation', 'Love Letter', 'Conscious Connection',
  'Dreams, Goals, and Tasks', 'Travel Forward in Time', 'The Final Chapter',
  'Gratitude', 'The Method in Eight Steps', 'State and Meaning',
  'Daily Conditions and Support', 'The Curriculum', 'Career Takeaways',
  'Thoughts on Paper', 'Sadness', 'What I’m Leaving With',
];

const featured = [
  { title: 'Core Values', file: '02.pdf', asset: require('../../public/worksheets/02.pdf') },
  { title: 'Complete blank workbook', file: 'workbook.pdf', asset: require('../../public/worksheets/workbook.pdf') },
];

function PdfLink({ title, file, downloadName }: { title: string; file: string; downloadName?: string }) {
  return (
    <a href={`/worksheets/${file}`} target={downloadName ? undefined : '_blank'} rel="noopener noreferrer" download={downloadName}
      style={{ color: palette.primary, fontFamily: journeyFonts.medium, fontSize: 16, lineHeight: '24px', paddingBlock: 8, textDecoration: 'underline' }}>
      {title}
    </a>
  );
}

export default function ResourcesScreen() {
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState('');

  async function sharePdf(assetId: number) {
    setError('');
    try {
      const asset = await Asset.fromModule(assetId).downloadAsync();
      if (!asset.localUri || !await Sharing.isAvailableAsync()) throw new Error('Sharing unavailable');
      await Sharing.shareAsync(asset.localUri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf' });
    } catch {
      setError('This PDF couldn’t open. Please try again.');
    }
  }

  return (
    <Flow page="Resources" title="Resources" intro="Open or save a blank worksheet.">
      {featured.map(({ title, file, asset }) => (
        <View key={file} style={flowStyles.block}>
          <Text style={flowStyles.label}>{title}</Text>
          {Platform.OS === 'web' ? (
            <View style={flowStyles.chipRow}>
              <PdfLink title={`Open ${title} PDF`} file={file} />
              <PdfLink title={`Download ${title} PDF`} file={file} downloadName={`${title}.pdf`} />
            </View>
          ) : (
            <Pressable accessibilityRole="button" onPress={() => void sharePdf(asset)} style={flowStyles.chip}>
              <Text style={flowStyles.chipText}>Open or save PDF</Text>
            </Pressable>
          )}
        </View>
      ))}
      {error ? <Text accessibilityRole="alert" style={flowStyles.error}>{error}</Text> : null}
      {Platform.OS === 'web' && (
        <View style={[flowStyles.block, { backgroundColor: palette.paper }]}>
          <Pressable accessibilityRole="button" accessibilityState={{ expanded: showAll }} onPress={() => setShowAll(!showAll)} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={flowStyles.link}>{showAll ? 'Hide individual worksheets' : 'View individual worksheets'}</Text>
          </Pressable>
          {showAll && worksheets.map((title, index) => (
            <PdfLink key={title} title={`${title} (PDF)`} file={`${String(index + 1).padStart(2, '0')}.pdf`} />
          ))}
        </View>
      )}
    </Flow>
  );
}
