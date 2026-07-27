import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import { ProfileProvider } from './context/ProfileContext';
import RootStack from './navigation/RootStack';

// The app root. Order of the wrappers matters:
//   GestureHandlerRootView -> needed by the Drawer navigator
//   SafeAreaProvider       -> keeps content clear of notches / status bars
//   ProfileProvider        -> shares the editable profile with every screen
//   NavigationContainer    -> the single container all navigators live inside
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ProfileProvider>
          <NavigationContainer>
            <RootStack />
          </NavigationContainer>
          <StatusBar style="auto" />
        </ProfileProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
