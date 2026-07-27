import { View, Text } from 'react-native';

import { styles } from '../styles/common';
import { author } from '../data/appData';

// DRAWER · app name, a one-line description, and your name + student ID.
export default function AboutScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>About Campus Connect</Text>
      <Text style={styles.body}>
        Campus Connect is a demo student app for browsing announcements, courses,
        your timetable and campus events — built to practise React Navigation.
      </Text>

      <View style={styles.spacer} />
      <Text style={styles.row}>Built by: {author.name}</Text>
      <Text style={styles.row}>Student ID: {author.studentId}</Text>
    </View>
  );
}
