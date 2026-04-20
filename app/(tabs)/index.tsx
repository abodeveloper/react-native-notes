import { useNotes } from "@/hooks/useNotes";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const { notes, loading, addNote, deleteNote } = useNotes();
  const [inputText, setInputText] = useState("");
  
  // Yuklash animatsiyasi
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#534AB7" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📝 DevNotes</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Yangi eslatma..."
          placeholderTextColor="#555"
          value={inputText}
          onChangeText={setInputText}
          returnKeyType="done"
          onSubmitEditing={() => addNote(inputText)}
        />
        <TouchableOpacity style={styles.addButton} onPress={() => addNote(inputText)}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {notes.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.emptyText}>Hali eslatma yo&apos;q</Text>
          <Text style={styles.emptySubtext}>
            Yuqoridan birinchisini qo&apos;shing!
          </Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardLeft}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                </View>
                <Text style={styles.noteTitle}>{item.title}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteNote(item.id)}>
                <Text style={styles.deleteBtn}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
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
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 14,
    color: "#ffffff",
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  addButton: {
    backgroundColor: "#534AB7",
    borderRadius: 12,
    width: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "300",
  },
  list: {
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2a2a2a",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardLeft: {
    flex: 1,
  },
  tag: {
    backgroundColor: "#534AB7",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  tagText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "600",
  },
  noteTitle: {
    color: "#ffffff",
    fontSize: 15,
  },
  deleteBtn: {
    color: "#555",
    fontSize: 18,
    paddingLeft: 12,
  },
  emptyText: {
    color: "#555",
    fontSize: 18,
    fontWeight: "500",
  },
  emptySubtext: {
    color: "#333",
    fontSize: 14,
    marginTop: 8,
  },
});
