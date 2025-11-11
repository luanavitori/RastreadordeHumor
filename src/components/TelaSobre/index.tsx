import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function TelaSobre({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o Rastreador de Humor</Text>
      <Text style={styles.text}>
        Este aplicativo ajuda você a registrar seu humor diário e acompanhar sua
        média emocional ao longo do tempo. ✨
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
