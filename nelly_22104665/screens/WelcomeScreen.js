import { View, Text, Button } from 'react-native';

import { styles } from '../styles/common';

// ROOT STACK · entry screen.
// A title + a "Get Started" button that navigates into "Main" (the drawer).
export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.centered}>
      <Text style={styles.heading}>Campus Connect</Text>
      <Text style={styles.subheading}>Your UG student companion</Text>
      <Button title="Get Started" onPress={() => navigation.navigate('Main')} />
    </View>
  );
}
