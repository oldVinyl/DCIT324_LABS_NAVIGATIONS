import { View, Text, Button } from 'react-native';

import { styles } from '../styles/common';

// NESTED HOME STACK · receives the tapped event through route params and shows
// its full details. The native stack already gives a header back arrow, and we
// add an explicit back button too (as the lab asks for).
export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>{event.title}</Text>
      <Text style={styles.meta}>{event.date}</Text>
      <Text style={styles.body}>{event.description}</Text>

      <View style={styles.spacer} />
      <Button title="← Back to Feed" onPress={() => navigation.goBack()} />
    </View>
  );
}
