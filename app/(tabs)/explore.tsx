import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useFavorites } from "../modal";

export default function FavoritesScreen() {
  const router = useRouter();
  const { favorites, removeFavorite, loadingFavorites } = useFavorites();

  if (loadingFavorites) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Loading favorites...</Text>
      </View>
    );
  }

  if (favorites.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>No favorites yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Saved Articles</Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Pressable
              style={styles.cardMain}
              onPress={() =>
                router.push({
                  pathname: "/article/[id]",
                  params: { id: item.id, article: JSON.stringify(item) },
                })
              }
            >
              {item.imageUrl ? <Image source={{ uri: item.imageUrl }} style={styles.thumb} /> : null}
              <View style={styles.cardBody}>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.desc} numberOfLines={2}>
                  {item.description || "No description."}
                </Text>
              </View>
            </Pressable>

            <Pressable style={styles.removeBtn} onPress={() => removeFavorite(item.id)}>
              <Text style={styles.removeText}>Remove</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  list: { paddingBottom: 16 },
  card: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  cardMain: { flexDirection: "row", gap: 12 },
  thumb: { width: 80, height: 80, borderRadius: 10 },
  cardBody: { flex: 1, justifyContent: "center" },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  desc: { fontSize: 13, color: "#374151" },
  removeBtn: {
    marginTop: 10,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#FCA5A5",
    alignItems: "center",
  },
  removeText: { color: "#B91C1C", fontWeight: "800" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  muted: { color: "#6B7280" },
});
