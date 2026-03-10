import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  const params = useLocalSearchParams();

  return (
    <View>
      <Text>Escogiste {params.name}</Text>
    </View>
  );
}
