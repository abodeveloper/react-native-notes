import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, router } from "expo-router";

export default function NoteDetail() {
  const { id, title } = useLocalSearchParams(); // ← URL params

  return (
    <View style={styles.container}>
      {/* Orqaga tugmasi */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()} // ← orqaga qaytish
      >
        <Text style={styles.backText}>← Orqaga</Text>
      </TouchableOpacity>

      <Text style={styles.header}>{title}</Text>
      <Text style={styles.id}>ID: {id}</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          Bu yerda eslatma tafsilotlari bo&apos;ladi...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f0f",
    padding: 24,
    paddingTop: 60,
  },
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: "#534AB7",
    fontSize: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 8,
  },
  id: {
    color: "#555",
    fontSize: 13,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  cardText: {
    color: "#888",
    fontSize: 15,
    lineHeight: 22,
  },
});
