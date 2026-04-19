import { View, StyleSheet, ImageBackground, Animated } from "react-native";
import { ReactNode, useEffect, useRef } from "react";

type Props = {
  bg: any;
  children: ReactNode;
};

export default function SceneCard({ bg, children }: Props) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ImageBackground source={bg} style={styles.bg} resizeMode="cover">
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.card,
            {
              opacity: fade,
              transform: [{ scale }],
            },
          ]}
        >
          {children}
        </Animated.View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
    padding: 16,
  },
  card: {
    backgroundColor: "rgba(20,20,20,0.9)",
    borderRadius: 20,
    padding: 18,
    marginBottom: 20,
  },
});