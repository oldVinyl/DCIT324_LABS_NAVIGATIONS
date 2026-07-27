import { createDrawerNavigator } from '@react-navigation/drawer';

import TabNavigator from './TabNavigator';
import AnnouncementsScreen from '../screens/AnnouncementsScreen';
import AboutScreen from '../screens/AboutScreen';
import HelpScreen from '../screens/HelpScreen';

// ============================================================================
// DRAWER NAVIGATOR  (lives inside the root stack's "Main" screen)
//   Dashboard      -> renders the bottom Tab navigator (default screen)
//   Announcements
//   About
//   Help & Support
//
// The drawer header (with the hamburger button) is shown on every screen, so
// the side menu is reachable from anywhere in the app.
// ============================================================================
const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Dashboard">
      <Drawer.Screen name="Dashboard" component={TabNavigator} />
      <Drawer.Screen name="Announcements" component={AnnouncementsScreen} />
      <Drawer.Screen name="About" component={AboutScreen} />
      <Drawer.Screen name="Help & Support" component={HelpScreen} />
    </Drawer.Navigator>
  );
}
