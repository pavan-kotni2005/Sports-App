import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Limit possible roles
type UserRole = "coach" | "admin" | "main";

export default function Layout2() {
  const [role, setRole] = useState<UserRole>("admin"); // default to "main"

  useEffect(() => {
    const fetchUserType = async () => {
      try {
        const type = await AsyncStorage.getItem("userType");

        if (type === "coach" || type === "admin" || type === "main") {
          setRole(type);
        } else {
          setRole("main"); // default if invalid or not found
        }
      } catch (error) {
        console.error("Error reading user type:", error);
        setRole("main"); // fallback
      }
    };

    fetchUserType();
  }, []);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {role === "coach" && (
        <Stack.Screen name="coachscreen"  />
      )}

      {role === "admin" && (
        <Stack.Screen name="adminscreen"  />
      )}

      {role === "main" && (
        <Stack.Screen name="mainscreen"  />
      )}

      {/* Other screens */}
      <Stack.Screen
        name="kabaddi/adminkabaddihome"
      />
      <Stack.Screen
        name="volleyball/adminvolleyballhome"
      />
      <Stack.Screen
        name="cricket/usercrickethome"
      />
      <Stack.Screen
        name="kabaddi/coachkabaddihome"
      />
      <Stack.Screen
        name="kabaddi/userkabaddihome"
      />
      <Stack.Screen
        name="volleyball/uservolleyballhome"
      />
      <Stack.Screen
        name="cricket/coachcrickethome"
      />
      <Stack.Screen
        name="volleyball/coachvolleyballhome"
      />
      <Stack.Screen
        name="cricket/admincrickethome"
      />
    </Stack>
  );
}
