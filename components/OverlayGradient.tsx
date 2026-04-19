import { View, StyleSheet } from "react-native";

export default function OverlayGradient() {
  return <View style={styles.overlay} />;
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
});