import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { UsersContextProvider } from "@/context/UsersContext";
import { useColorScheme } from "@/hooks/useColorScheme";

/**
 * Interview Problem – Build a Small Themed App
 *
 * Your task is to build a small mobile app using Expo.
 *
 * Requirements (flexible):
 * - The app should support both light and dark mode.
 * - It should have at least two screens with some way to navigate between them.
 * - On one screen, show a list of items.
 * - On another screen, allow the user to add something new that appears in the list.
 * - Items that are completed or changed should look visually different in some way.
 *
 * Optional ideas (choose what you like):
 * - Any additional features that can showcase your skills and knowledge of React Native.
 * - Save data using state manager and async storage (bonus)
 * - Use colors or styles that highlight the difference between light and dark themes.
 *
 */

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <UsersContextProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ title: "Users" }} />
          <Stack.Screen name="createUser" options={{ title: "Create User" }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </UsersContextProvider>
  );
}
