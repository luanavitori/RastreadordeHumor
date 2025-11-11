import React from "react";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./styles";

export default function TelaResumo({ navigation, route }: any) {
  const { entries, setEntries } = route.params;

  const calcularMedia = () => {
    if (entries.length === 0) return 0;
    const soma = entries.reduce((acc: number, e: any) => acc + e.rating, 0);
    return (soma / entries.length).toFixed(2);
  };

  const limpar = async () => {
    Alert.alert("Confirmar", "Deseja apagar todos os registros?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Apagar",
        style: "destructive",
        onPress: async () => {
          setEntries([]);
          await AsyncStorage.removeItem("@humor_entries");
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumo</Text>
      <Text style={styles.subtitle}>Média: {calcularMedia()}</Text>

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.rating}>Nota: {item.rating}</Text>
            <Text style={styles.date}>
              {new Date(item.date).toLocaleString()}
            </Text>
            {item.note && <Text style={styles.note}>{item.note}</Text>}
          </View>
        )}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={limpar}>
        <Text style={styles.buttonText}>Limpar Tudo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.navigate("Inicio")}
      >
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
