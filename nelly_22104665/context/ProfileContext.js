import { createContext, useContext, useState } from 'react';

import { initialProfile } from '../data/appData';

// The profile is shared app-wide so that EditProfile (which lives on the ROOT
// stack) can update it and have the Profile tab (buried deep in the navigators)
// reflect the change automatically when you go back.
const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(initialProfile);

  // Merge in only the fields that changed.
  const updateProfile = (updates) =>
    setProfile((prev) => ({ ...prev, ...updates }));

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

// Small convenience hook so screens can just call `useProfile()`.
export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used inside a <ProfileProvider>');
  }
  return context;
}
