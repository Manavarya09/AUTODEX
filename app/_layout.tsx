import { Stack } from "expo-router"
import { AuthProvider } from "../src/context/AuthContext"
import { GameProvider } from "../src/context/GameContext"
import { StatusBar } from "expo-status-bar"

export default function RootLayout() {
  return (
    <AuthProvider>
      <GameProvider>
        <StatusBar style="light" />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
        </Stack>
      </GameProvider>
    </AuthProvider>
  )
}
