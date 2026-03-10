import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, ScrollView } from "react-native";
import PokemonCard from "../components/PokemonCard";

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
    <ScrollView>
      <Button title="Pokemon page" onPress={() => router.push("/pokemon")} />
      <Button title="New Screen" onPress={() => router.push("/newScreen")} />
      <Button
        title="Dynamic Route"
        onPress={() => router.push("/pokemon/[name]")}
      />

      {result.map((pokemon) => (
        <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} />
      ))}
    </ScrollView>
  );
}
