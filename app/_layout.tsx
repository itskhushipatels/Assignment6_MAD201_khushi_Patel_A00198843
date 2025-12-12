import { Stack } from "expo-router";
import { FavoritesProvider } from "./modal";

export default function RootLayout() {
  return (
    <FavoritesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </FavoritesProvider>
  );
}
