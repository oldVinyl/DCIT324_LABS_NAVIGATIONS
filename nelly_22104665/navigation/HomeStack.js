import { createNativeStackNavigator } from '@react-navigation/native-stack';

import FeedScreen from '../screens/FeedScreen';
import EventDetailsScreen from '../screens/EventDetailsScreen';

// ============================================================================
// NESTED STACK NAVIGATOR  (lives inside the "Home" tab)
//   Feed          -> list of tappable events (initial screen)
//   EventDetails  -> pushed when you tap an event; receives it via params
//
// This is the "stack inside a tab inside a drawer inside a stack" nesting the
// lab is really about.
// ============================================================================
const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator initialRouteName="Feed">
      <Stack.Screen name="Feed" component={FeedScreen} />
      <Stack.Screen
        name="EventDetails"
        component={EventDetailsScreen}
        options={{ title: 'Event Details' }}
      />
    </Stack.Navigator>
  );
}
