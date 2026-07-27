import { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

import { styles } from '../styles/common';
import { useProfile } from '../context/ProfileContext';

// ROOT STACK · pushed on top of everything from the Profile tab.
// The current values arrive via route params (for pre-filling the form) and the
// shared context is what actually gets updated on Save.
export default function EditProfileScreen({ route, navigation }) {
  const { updateProfile } = useProfile();

  // Pre-fill the form from the params passed in by the Profile screen.
  const current = route.params?.profile ?? {};
  const [name, setName] = useState(current.name ?? '');
  const [bio, setBio] = useState(current.bio ?? '');
  const [programme, setProgramme] = useState(current.programme ?? '');

  const handleSave = () => {
    updateProfile({ name, bio, programme }); // update the shared profile
    navigation.goBack(); // return to the Profile tab, which now re-renders
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Edit Profile</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={styles.input}
        value={bio}
        onChangeText={setBio}
        multiline
      />

      <Text style={styles.label}>Programme</Text>
      <TextInput
        style={styles.input}
        value={programme}
        onChangeText={setProgramme}
      />

      <View style={styles.spacer} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
