import { ScrollView, View, Text } from 'react-native';

import { styles } from '../styles/common';
import { timetable } from '../data/appData';

// TAB · list of dummy class entries (day, time, course, venue).
export default function TimetableScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Timetable</Text>
      {timetable.map((slot) => (
        <View key={slot.id} style={styles.card}>
          <Text style={styles.itemTitle}>
            {slot.day} · {slot.time}
          </Text>
          <Text style={styles.meta}>
            {slot.course} — {slot.venue}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}
