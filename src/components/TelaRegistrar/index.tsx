import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styles from "./styles";

export default function TelaRegistrar({ navigation, route }: any) {
  const { entries, setEntries } = route.params;
  const [rating, setRating] = useState("5");
  const [note, setNote] = useState("");

  const salvarEntrada = async () => {
    const r = parseInt(rating);
    if (isNaN(r) || r < 1 || r > 10) {
      Alert.alert("Erro", "A nota deve estar entre 1 e 10!");
      return;
    }

    const nova = {
      id: Date.now().toString(),
      rating: r,
      note: note.trim(),
      date: new Date().toISOString(),
    };

    const atualizado = [nova, ...entries];
    setEntries(atualizado);

    await AsyncStorage.setItem("@humor_entries", JSON.stringify(atualizado));

    Alert.alert("Sucesso", "Humor registrado!");
    navigation.navigate("Resumo");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Text style={styles.title}>Registrar Humor</Text>

      <Text style={styles.label}>Nota (1–10)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={rating}
        onChangeText={setRating}
      />

      <Text style={styles.label}>Observação</Text>
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Como você se sentiu hoje?"
        value={note}
        onChangeText={setNote}
        multiline
      />

      <TouchableOpacity style={styles.primaryButton} onPress={salvarEntrada}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryButton} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Voltar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
