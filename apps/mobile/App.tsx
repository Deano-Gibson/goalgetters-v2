import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.header}>
        <Text style={styles.title}>GoalGetters</Text>
        <Text style={styles.subtitle}>Hello world. The v2 mobile app is running.</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.label}>Verification</Text>
        <Text style={styles.value}>If you can read this, Expo web is rendering correctly.</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.label}>API URL</Text>
        <Text style={styles.value}>{process.env.EXPO_PUBLIC_API_BASE_URL ?? "Not configured"}</Text>
      </View>

      <View style={styles.panel}>
        <Text style={styles.label}>Next</Text>
        <Text style={styles.value}>The product shell is ready for the first real coach workflow screen.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f7faf7",
    padding: 20,
    gap: 16
  },
  header: {
    marginTop: 32,
    marginBottom: 8
  },
  title: {
    color: "#142019",
    fontSize: 34,
    fontWeight: "800"
  },
  subtitle: {
    color: "#496153",
    fontSize: 16,
    marginTop: 6
  },
  panel: {
    backgroundColor: "#ffffff",
    borderColor: "#d8e4db",
    borderRadius: 8,
    borderWidth: 1,
    padding: 16
  },
  label: {
    color: "#5f7567",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0,
    textTransform: "uppercase"
  },
  value: {
    color: "#142019",
    fontSize: 16,
    lineHeight: 22,
    marginTop: 8
  }
});
