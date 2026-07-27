import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack from './HomeStack';
import CoursesScreen from '../screens/CoursesScreen';
import TimetableScreen from '../screens/TimetableScreen';
import ProfileScreen from '../screens/ProfileScreen';

// ============================================================================
// BOTTOM TAB NAVIGATOR  (lives inside the drawer's "Dashboard" screen)
//   Home       -> renders the nested Home stack (Feed -> EventDetails)
//   Courses
//   Timetable
//   Profile
//
// Tab headers are hidden because the drawer already shows a header on top.
// (The Home tab's inner stack shows its own header for the Feed/EventDetails
//  screens so you can see the push/pop back button.)
// ============================================================================
const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Courses" component={CoursesScreen} />
      <Tab.Screen name="Timetable" component={TimetableScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
