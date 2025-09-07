import { StyleSheet, Text, View } from "react-native";
import About from "./settings"; // Import the About component

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.content}>
        Edit app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    backgroundColor: "#62e2f3ff",
  },
  content: {
    fontSize: 15,
  },
});
