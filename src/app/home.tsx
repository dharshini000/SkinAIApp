import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Dharshini 👋</Text>
      <Text style={styles.subtitle}>Skin AI Dashboard</Text>

      <TouchableOpacity style={styles.card} onPress={() => router.push("/scan")}>
        <Text style={styles.cardText}>📸 Scan Skin</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push("/history")}>
        <Text style={styles.cardText}>📊 View History</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card} onPress={() => router.push("/profile")}>
        <Text style={styles.cardText}>👤 Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#F7F8FC" },
  title: { fontSize: 30, fontWeight: "bold", textAlign: "center" },
  subtitle: { fontSize: 18, textAlign: "center", marginBottom: 40, color: "gray" },
  card: { backgroundColor: "#6366F1", padding: 22, borderRadius: 20, marginBottom: 20 },
  cardText: { color: "white", fontSize: 22, fontWeight: "bold", textAlign: "center" },
});