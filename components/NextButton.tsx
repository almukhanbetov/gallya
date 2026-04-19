import { Pressable, Text, StyleSheet } from "react-native";

type Props = {
  title?: string;
  onPress: () => void;
};

export default function NextButton({ title = "Далее", onPress }: Props) {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#c0392b",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-end",
    marginTop: 16,
  },
  text: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});