import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "./global.css";
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{headerShown:false}}/>
        <Stack.Screen name="onboarding" options={{ headerShown: false }}/>
        <Stack.Screen name="store/[id]" options={{ headerShown: false }}/>
      </Stack>
    </GestureHandlerRootView>
  );
}