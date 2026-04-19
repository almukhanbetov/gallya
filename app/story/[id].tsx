import { useLocalSearchParams, router } from "expo-router";
import { galliaScenes } from "../../data/gallia";

import SceneCard from "../../components/SceneCard";
import StoryText from "../../components/StoryText";
import AnimatedCharacter from "../../components/AnimatedCharacter";
import NextButton from "../../components/NextButton";
import ProgressDots from "../../components/ProgressDots";

export default function StoryScreen() {
  const { id } = useLocalSearchParams();

  const index = galliaScenes.findIndex((s) => s.id === id);
  const scene = galliaScenes[index];
  const next = galliaScenes[index + 1];

  if (!scene) return null;

  return (
    <SceneCard bg={scene.bg}>
      <ProgressDots total={galliaScenes.length} current={index} />

      <AnimatedCharacter source={scene.character} />

      <StoryText title={scene.title} text={scene.text} />

      {next ? (
        <NextButton onPress={() => router.push(`/story/${next.id}`)} />
      ) : (
        <NextButton title="Сначала" onPress={() => router.replace("/")} />
      )}
    </SceneCard>
  );
}