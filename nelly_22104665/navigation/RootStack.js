import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import DrawerNavigator from './DrawerNavigator';

// ============================================================================
// ROOT STACK  (top level)
//   Welcome      -> entry screen
//   Main         -> renders the whole Drawer navigator
//   EditProfile  -> pushed ON TOP of everything (a modal-ish detail screen)
// ============================================================================
const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <Stack.Navigator initialRouteName="Welcome">
      <Stack.Screen
        name="Welcome"
        component={WelcomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Main"
        component={DrawerNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
        options={{ title: 'Edit Profile' }}
      />
    </Stack.Navigator>
  );
}
