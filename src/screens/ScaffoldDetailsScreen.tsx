import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function ScaffoldDetailsScreen({ route, navigation }: any) {
  const { scaffold } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Scaffold Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Scaffold ID</Text>
        <Text style={styles.value}>{scaffold.id}</Text>

        <Text style={styles.label}>Site</Text>
        <Text style={styles.value}>{scaffold.site}</Text>

        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>{scaffold.status}</Text>

        <Text style={styles.label}>Date</Text>
        <Text style={styles.value}>{scaffold.date}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{scaffold.description}</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Back</Text>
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
  card: {
    backgroundColor: "#f4c430",
    padding: 20,
    borderRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    color: "#222",
    marginTop: 2,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
