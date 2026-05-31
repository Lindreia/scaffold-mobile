import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dashboard</Text>
      <Text style={styles.subheader}>Welcome to the Scaffold App Demo</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("ViewScaffolds")}
      >
        <Text style={styles.cardTitle}>View Scaffolds</Text>
        <Text style={styles.cardSubtitle}>See all scaffold records</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("CreateScaffold")}
      >
        <Text style={styles.cardTitle}>Create Scaffold</Text>
        <Text style={styles.cardSubtitle}>Add a new scaffold entry</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Settings")}
      >
        <Text style={styles.cardTitle}>Settings</Text>
        <Text style={styles.cardSubtitle}>Profile & App Info</Text>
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
    fontSize: 28,
    fontWeight: "800",
    color: "#000",
  },
  subheader: {
    fontSize: 14,
    color: "#666",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#f4c430",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000",
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#333",
    marginTop: 4,
  },
});
