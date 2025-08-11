
import React from 'react'
import { Stack } from 'expo-router'
const adminlayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="adminsettings" />
    </Stack>
  )
}

export default adminlayout
