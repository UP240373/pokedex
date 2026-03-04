import { useEffect, useState } from "react";
import { Text, View } from "react-native";

export default function Index() {
  const [result, setResult] = useState<any[]>([]);

  useEffect(() => {
    console.log("Entre en pantalla");
    getPokemons();
  }, []);

  const getPokemons = async () => {
    const url = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0";
    const response = await fetch(url, {
      method: "GET",
    });

    const data = await response.json();
    console.log(data);
    setResult(data.results);
  };

  return (
    <View>
      {result.map((pokemon) => (
        <Text key={pokemon.name}>{pokemon.name}</Text>
      ))}
    </View>
  );
}
