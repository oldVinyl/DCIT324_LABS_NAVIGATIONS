# Campus Connect

A small React Native (Expo) app built for a **navigation lab**. It demonstrates
all three core navigation patterns and, more importantly, how they **nest**:

- **Stack** navigation (push/pop, params)
- **Bottom Tab** navigation
- **Drawer** navigation

Everything is dummy/hardcoded — this is about navigation structure, not design or
a backend. Built with **React Navigation v7** (Option A).

---

## Navigation architecture

```
Root Stack Navigator                      navigation/RootStack.js
├── Welcome                               screens/WelcomeScreen.js
├── Main  ──────────────► Drawer          navigation/DrawerNavigator.js
│                         ├── Dashboard ─► Tabs   navigation/TabNavigator.js
│                         │                ├── Home ─► Home Stack   navigation/HomeStack.js
│                         │                │           ├── Feed          screens/FeedScreen.js
│                         │                │           └── EventDetails  screens/EventDetailsScreen.js
│                         │                ├── Courses     screens/CoursesScreen.js
│                         │                ├── Timetable   screens/TimetableScreen.js
│                         │                └── Profile     screens/ProfileScreen.js
│                         ├── Announcements   screens/AnnouncementsScreen.js
│                         ├── About           screens/AboutScreen.js
│                         └── Help & Support  screens/HelpScreen.js
└── EditProfile                           screens/EditProfileScreen.js
```

So the nesting is: **Stack → Drawer → Tabs → Stack**. That's the whole point of
the lab.

---

## How the pieces fit (the interesting bits)

- **`App.js`** wraps everything in `GestureHandlerRootView` (needed by the
  Drawer), `SafeAreaProvider`, a `ProfileProvider`, and one `NavigationContainer`.
- **Passing params:** the Feed list calls
  `navigation.navigate('EventDetails', { event })`, and `EventDetailsScreen`
  reads it back with `route.params.event`.
- **Editing the profile across navigators:** `EditProfile` lives on the *root*
  stack, but `Profile` is buried inside Tabs → Drawer. Calling
  `navigation.navigate('EditProfile', { profile })` from Profile works because
  the request **bubbles up** to the root stack. The profile itself is shared via
  a small React Context (`context/ProfileContext.js`), so when Edit Profile saves
  and calls `goBack()`, the Profile tab re-renders with the new values.
- **Headers:** the Drawer shows the header (with the ☰ hamburger) so the side
  menu is reachable everywhere. The Tabs hide their own headers to avoid
  clutter. The **Home tab's inner stack keeps its header** on purpose — that's
  what gives you the animated back arrow when you push `EventDetails`, so you can
  actually *see* the nested stack working. (This is why the Home tab briefly
  shows two header bars — that's expected, not a bug.)

---

## ✏️ Edit your details

Your name and student ID are placeholders in **one** place:
`data/appData.js`, at the top:

```js
export const author = {
  name: 'Your Name',       // <-- your full name
  studentId: '102XXXXXX',  // <-- your index / student ID
};
```

These feed both the **About** screen and the default **Profile**.

---

## Run it

From this folder:

```bash
npm install      # first time only (already done if you're reading this)
npx expo start
```

Then:

- **Phone:** install **Expo Go** from the App Store / Play Store and scan the QR
  code shown in the terminal.
- **iOS simulator:** press `i` (requires the full **Xcode**, not just Command
  Line Tools).
- **Android emulator:** press `a` (requires **Android Studio**).

---

## Project layout

```
data/appData.js            all dummy data + your placeholder details
context/ProfileContext.js  shared, editable profile
styles/common.js           minimal shared styles (readability only)
navigation/                RootStack, DrawerNavigator, TabNavigator, HomeStack
screens/                   the 10 screens
App.js                     providers + NavigationContainer + RootStack
```
