import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function TelaInicio({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rastreador de Humor 💭</Text>
      <Text style={styles.subtitle}>
        Registre como você se sente e acompanhe sua média emocional ao longo dos dias.
      </Text>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate("Registrar")}
      >
        <Text style={styles.buttonText}>Registrar Humor</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate("Resumo")}
      >
        <Text style={styles.buttonText}>Ver Resumo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => navigation.navigate("Sobre")}
      >
        <Text style={styles.linkText}>Sobre o App</Text>
      </TouchableOpacity>
    </View>
  );
}


