import { ScrollView, View, Text } from 'react-native';

import { styles } from '../styles/common';
import { announcements } from '../data/appData';

// DRAWER · a simple list of dummy announcements (title + date + short text).
export default function AnnouncementsScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Announcements</Text>
      {announcements.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.meta}>{item.date}</Text>
          <Text style={styles.body}>{item.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
