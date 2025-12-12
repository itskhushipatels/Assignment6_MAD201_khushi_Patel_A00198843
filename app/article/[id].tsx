import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View, ScrollView, Linking } from "react-native";
import type { Article } from "../modal";
import { useFavorites } from "../modal";

export default function ArticleDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const raw = typeof params.article === "string" ? params.article : "";
  const article: Article = raw ? JSON.parse(raw) : { id: String(params.id), title: "Article" };

  const fav = isFavorite(article.id);

  const onToggleFavorite = async () => {
    if (fav) await removeFavorite(article.id);
    else await addFavorite(article);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>Back</Text>
      </Pressable>

      {article.imageUrl ? <Image source={{ uri: article.imageUrl }} style={styles.image} /> : null}

      <Text style={styles.title}>{article.title}</Text>

      <Text style={styles.meta}>
        {article.author ? `By ${article.author}` : "Unknown author"}
        {article.date ? ` • ${article.date}` : ""}
      </Text>

      <Text style={styles.content}>
        {article.content || article.description || "No content available."}
      </Text>

      <Pressable style={styles.button} onPress={onToggleFavorite}>
        <Text style={styles.buttonText}>{fav ? "Remove from Favorites" : "Save to Favorites"}</Text>
      </Pressable>

      {article.url ? (
        <Pressable style={styles.linkBtn} onPress={() => Linking.openURL(article.url!)}>
          <Text style={styles.linkText}>Open Source Link</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  backBtn: { alignSelf: "flex-start", marginBottom: 10 },
  backText: { color: "#2563EB", fontWeight: "700" },
  image: { width: "100%", height: 220, borderRadius: 14, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: "800", marginBottom: 6 },
  meta: { color: "#6B7280", marginBottom: 14 },
  content: { fontSize: 15, lineHeight: 22, color: "#111827", marginBottom: 16 },
  button: { backgroundColor: "#2196F3", padding: 12, borderRadius: 10, alignItems: "center" },
  buttonText: { color: "#FFF", fontWeight: "bold" },
  linkBtn: { marginTop: 12, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: "#D1D5DB" },
  linkText: { textAlign: "center", fontWeight: "700", color: "#111827" },
});
