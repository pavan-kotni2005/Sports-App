// app/(tabs)/profile/layout.tsx

import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      
      <Stack.Screen name="Main" />
      <Stack.Screen name="SettingScreen" />
      <Stack.Screen name="likes" />
      <Stack.Screen name="saved" />     
      <Stack.Screen name="Security" />
      <Stack.Screen name="edit-profile" />
      <Stack.Screen name="help" />
      <Stack.Screen name="about" />
      <Stack.Screen name="Postscreen" />
      
    </Stack>
  );
}
