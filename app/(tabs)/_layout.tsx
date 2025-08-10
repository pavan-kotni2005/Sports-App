import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import type { RouteProp } from '@react-navigation/native';

export default function Layout() {
  return (
    <Tabs
      screenOptions={({ route }: { route: RouteProp<Record<string, object | undefined>, string> }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#B57EDC',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#eee',
          height: 60,
        },
        tabBarIcon: ({ color, size, focused }: { color: string; size: number; focused: boolean }) => {
          const icons = {
            home: focused ? 'home' : 'home-outline',
            messages: focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline',
            tournments: focused ? 'trophy' : 'trophy-outline',
            stores: focused ? 'cart' : 'cart-outline',
            profile: focused ? 'person' : 'person-outline',
          };

          const iconName = icons[route.name as keyof typeof icons] || 'ellipse-outline';
          return <Ionicons name={iconName as any} size={size} color={color} />; // <-- type assertion
        },
      })}
    >
      <Tabs.Screen name="home" options={{ title: 'Home' }} />
      <Tabs.Screen name="messages" options={{ title: 'Messages' }} />
      <Tabs.Screen name="tournments" options={{ title: 'Tournaments' }} />
      <Tabs.Screen name="stores" options={{ title: 'Stores' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}