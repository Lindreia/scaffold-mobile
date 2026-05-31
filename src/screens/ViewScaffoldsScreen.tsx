import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  FlatList,
} from "react-native";

import { dummyScaffolds, Scaffold } from "../data/dummyScaffold";

export default function ViewScaffoldsScreen({ navigation }: any) {
  const [loading, setLoading] = useState(true);
  const [scaffolds, setScaffolds] = useState<Scaffold[]>([]);

  useEffect(() => {
    // Fake loading delay for polished demo
    setTimeout(() => {
      setScaffolds(dummyScaffolds);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f4c430" />
        <Text style={styles.loadingText}>Loading scaffolds…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>All Scaffolds</Text>
      <Text style={styles.subheader}>Demo Data — Not Live</Text>

      <FlatList
        data={scaffolds}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("ScaffoldDetails", { scaffold: item })
            }
          >
            <Text style={styles.cardTitle}>{item.id}</Text>
            <Text style={styles.cardSubtitle}>{item.site}</Text>
            <Text style={styles.cardStatus}>Status: {item.status}</Text>
            <Text style={styles.cardDate}>Date: {item.date}</Text>
          </TouchableOpacity>
        )}
      />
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
  },
  subheader: {
    fontSize: 14,
    color: "#666",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#f4c430",
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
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
  cardStatus: {
    fontSize: 13,
    color: "#222",
    marginTop: 6,
  },
  cardDate: {
    fontSize: 12,
    color: "#444",
    marginTop: 2,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: "#555",
  },
});
