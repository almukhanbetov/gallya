import { View, StyleSheet } from "react-native";

type Props = {
  total: number;
  current: number;
};

export default function ProgressDots({ total, current }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i === current ? styles.active : styles.inactive,
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 10,
  },
  dot: {
    height: 4,
    flex: 1,
    borderRadius: 4,
  },
  active: {
    backgroundColor: "#fff",
  },
  inactive: {
    backgroundColor: "rgba(255,255,255,0.3)",
  },
}); 