import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from "react-native";

export default function CreateScaffoldScreen({ navigation }: any) {
  const [site, setSite] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!site || !status || !description) {
      Alert.alert("Missing Fields", "Please fill in all fields.");
      return;
    }

    setLoading(true);

    // Fake submit delay for polished demo
    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        "Success",
        "Scaffold created successfully (demo mode).",
        [
          {
            text: "OK",
            onPress: () => navigation.navigate("ViewScaffolds"),
          },
        ]
      );
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Create Scaffold</Text>

      <TextInput
        style={styles.input}
        placeholder="Site Location"
        placeholderTextColor="#777"
        value={site}
        onChangeText={setSite}
      />

      <TextInput
        style={styles.input}
        placeholder="Status (e.g., Installed)"
        placeholderTextColor="#777"
        value={status}
        onChangeText={setStatus}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Description"
        placeholderTextColor="#777"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.buttonText}>Submit</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Cancel</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "800",
    color: "#000",
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#f2f2f2",
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 15,
  },
  button: {
    backgroundColor: "#f4c430",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
    color: "#000",
  },
  backButton: {
    marginTop: 20,
    paddingVertical: 12,
  },
  backButtonText: {
    textAlign: "center",
    fontSize: 15,
    color: "#555",
  },
});
