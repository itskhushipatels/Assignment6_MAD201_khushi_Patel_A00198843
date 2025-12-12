import { StyleSheet, Text, View } from "react-native";

const DEVELOPER_NAME = "Khushi Patel";
export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>News Reader App</Text>
      <Text style={styles.text}>Developer: Khushi Patel </Text>
      <Text style={styles.text}>Course: MAD201 Cross Platform</Text>
      <Text style={styles.text}>Features: API News, Details, Favorites (AsyncStorage)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 10 },
  text: { fontSize: 14, color: "#374151", marginTop: 4, textAlign: "center" },
});
