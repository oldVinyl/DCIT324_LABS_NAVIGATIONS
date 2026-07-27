import { View, Text, Button } from 'react-native';

import { styles } from '../styles/common';
import { useProfile } from '../context/ProfileContext';

// TAB · shows the student profile and an "Edit Profile" button.
// The button pushes EditProfile from the ROOT stack (navigation bubbles up to
// find it) and passes the current values so the form can pre-fill them.
export default function ProfileScreen({ navigation }) {
  const { profile } = useProfile();

  return (
    <View style={styles.screen}>
      <Text style={styles.heading}>Profile</Text>

      <Text style={styles.row}>Name: {profile.name}</Text>
      <Text style={styles.row}>Index Number: {profile.indexNumber}</Text>
      <Text style={styles.row}>Programme: {profile.programme}</Text>
      <Text style={styles.row}>Level: {profile.level}</Text>
      <Text style={styles.row}>Bio: {profile.bio}</Text>

      <View style={styles.spacer} />
      <Button
        title="Edit Profile"
        onPress={() => navigation.navigate('EditProfile', { profile })}
      />
    </View>
  );
}
