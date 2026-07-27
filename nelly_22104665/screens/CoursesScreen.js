import { ScrollView, View, Text } from 'react-native';

import { styles } from '../styles/common';
import { courses } from '../data/appData';

// TAB · list of dummy enrolled courses (code, title, credit hours).
export default function CoursesScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>My Courses</Text>
      {courses.map((course) => (
        <View key={course.id} style={styles.card}>
          <Text style={styles.itemTitle}>
            {course.code} — {course.title}
          </Text>
          <Text style={styles.meta}>{course.credits} credit hours</Text>
        </View>
      ))}
    </ScrollView>
  );
}
