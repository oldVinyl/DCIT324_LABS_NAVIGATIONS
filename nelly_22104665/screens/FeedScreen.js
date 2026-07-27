import { ScrollView, Pressable, Text } from 'react-native';

import { styles } from '../styles/common';
import { feedEvents } from '../data/appData';

// NESTED HOME STACK · list of tappable campus events (title + date).
// Tapping an item pushes EventDetails and passes the whole event via params.
export default function FeedScreen({ navigation }) {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.heading}>Campus Feed</Text>
      {feedEvents.map((event) => (
        <Pressable
          key={event.id}
          style={styles.card}
          onPress={() => navigation.navigate('EventDetails', { event })}
        >
          <Text style={styles.itemTitle}>{event.title}</Text>
          <Text style={styles.meta}>{event.date}  ·  tap for details ›</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
