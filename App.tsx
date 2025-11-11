import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import TelaInicio from "./src/screens/HomeScreen";
import TelaRegistrar from "./src/screens/RegistrarScreen";
import TelaResumo from "./src/screens/ResumoScreen";
import TelaSobre from "./src/screens/AboutScreen";

const Stack = createStackNavigator();

export default function App() {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await AsyncStorage.getItem("@moodme_entries");
        if (data) setEntries(JSON.parse(data));
      } catch (e) {
        console.log("Erro ao carregar dados:", e);
      }
    })();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" options={{ headerShown: false }}>
          {(props) => <HomeScreen {...props} />}
        </Stack.Screen>

        <Stack.Screen name="Registrar" options={{ title: "Registrar Humor" }}>
          {(props) => (
            <RegistrarScreen
              {...props}
              route={{ ...props.route, params: { entries, setEntries } }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Resumo" options={{ title: "Resumo" }}>
          {(props) => (
            <ResumoScreen
              {...props}
              route={{ ...props.route, params: { entries, setEntries } }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Sobre" component={AboutScreen} options={{ title: "Sobre o App" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


