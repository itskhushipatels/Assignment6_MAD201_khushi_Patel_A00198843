import axios from "axios";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import type { Article } from "../modal";

const API_URL = "https://api.spaceflightnewsapi.net/v4/articles/?limit=25";

export default function HomeScreen() {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const fetchNews = async () => {
    setLoading(true);
    setErrorMsg("");

    try {
      const response = await axios.get(API_URL);

      
      const raw = response?.data?.results ?? [];

      const mapped: Article[] = raw.map((item: any) => ({
        id: String(item?.id),
        title: String(item?.title ?? "Untitled"),
        author: item?.news_site ?? "Unknown",
        description: item?.summary ?? "",
        content: item?.summary ?? "",
        imageUrl: item?.image_url,
        url: item?.url,
        date: item?.published_at,
      }));

      setArticles(mapped);
    } catch (e) {
      setErrorMsg("Failed to load news. Check internet or API.");
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.muted}>Loading news...</Text>
      </View>
    );
  }

  if (errorMsg) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{errorMsg}</Text>
        <Pressable style={styles.button} onPress={fetchNews}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Latest News</Text>

      <FlatList
        data={articles}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/article/[id]",
                params: { id: item.id, article: JSON.stringify(item) },
              })
            }
          >
            {item.imageUrl ? (
              <Image source={{ uri: item.imageUrl }} style={styles.thumb} />
            ) : null}

            <View style={styles.cardBody}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.desc} numberOfLines={3}>
                {item.description || "No description available."}
              </Text>
            </View>
          </Pressable>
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
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    gap: 12,
    backgroundColor: "#FFFFFF",
  },
  thumb: { width: 80, height: 80, borderRadius: 10 },
  cardBody: { flex: 1, justifyContent: "center" },
  title: { fontSize: 16, fontWeight: "700", marginBottom: 6 },
  desc: { fontSize: 13, color: "#374151" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  muted: { marginTop: 10, color: "#6B7280" },
  error: { color: "#B91C1C", marginBottom: 12, textAlign: "center" },
  button: { backgroundColor: "#2196F3", padding: 10, borderRadius: 8 },
  buttonText: { color: "#FFF", fontWeight: "bold" },
});
