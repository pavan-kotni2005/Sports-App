// app/store/_layout.tsx

import { Stack } from 'expo-router';

export default function StoreLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>

      <Stack.Screen name="index" />
      <Stack.Screen name="Cart" />
      <Stack.Screen name="search" />
      <Stack.Screen name="sell" />
      <Stack.Screen name="myProducts" />
    </Stack>
  );
}
