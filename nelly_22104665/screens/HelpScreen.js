import { ScrollView, View, Text } from 'react-native';

import { styles } from '../styles/common';
import { faqs } from '../data/appData';

// DRAWER · a few FAQ items (question + answer) as plain text.
export default function HelpScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Help & Support</Text>
      {faqs.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.itemTitle}>Q: {item.question}</Text>
          <Text style={styles.body}>A: {item.answer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
