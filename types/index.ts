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

export interface User {
  id: number;
  name: string;
  email: string;
  rating: number;
  updatedAt?: number;
}

export type ThemeModes = "light" | "dark";
