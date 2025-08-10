import { StyleSheet, Text, View } from 'react-native'
import { Stack } from 'expo-router';
import React from 'react'

const _layout = () => {
  return (
    <Stack>
        {/* Main tabs navigation (hidden header) */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    
        {/* Auth screens */}
        <Stack.Screen name="(auth)/signin" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)/signup" options={{ headerShown: false }} />
    
    </Stack>
  )
}

export default _layout

const styles = StyleSheet.create({})