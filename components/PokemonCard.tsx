import { router } from "expo-router";
import React from "react";
import { Image, Pressable, Text } from "react-native";

interface PokemonCardPromps {
  name: string;
  url: string;
}

export default function PokemonCard(props: PokemonCardPromps) {
  const id = props.url.split("/").at(-2);
  const pokemonImage = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

  return (
    <Pressable
      onPress={() => router.push(`/pokemon/${props.name}`)}
      style={{
        padding: 10,
        borderWidth: 1,
        alignItems: "center",
      }}
    >
      <Image
        source={{ uri: pokemonImage }}
        style={{ width: 100, height: 100 }}
      ></Image>
      <Text>{props.name}</Text>
      <Text>{props.url}</Text>
    </Pressable>
  );
}
