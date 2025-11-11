import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

import TelaInicio from "./src/components/TelaInicio";
import TelaRegistrar from "./src/components/TelaRegistrar";
import TelaResumo from "./src/components/TelaResumo";
import TelaSobre from "./src/components/TelaSobre";

export type RootStackParamList = {
  Inicio: undefined;
  Registrar: undefined;
  Resumo: undefined;
  Sobre: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  const [entries, setEntries] = useState<any[]>([]);

  useEffect(() => {
    (async () => {
      const data = await AsyncStorage.getItem("@humor_entries");
      if (data) setEntries(JSON.parse(data));
    })();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" options={{ headerShown: false }}>
          {(props) => <TelaInicio {...props} />}
        </Stack.Screen>

        <Stack.Screen name="Registrar" options={{ title: "Registrar Humor" }}>
          {(props) => (
            <TelaRegistrar
              {...props}
              route={{ ...props.route, params: { entries, setEntries } }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Resumo" options={{ title: "Resumo" }}>
          {(props) => (
            <TelaResumo
              {...props}
              route={{ ...props.route, params: { entries, setEntries } }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Sobre" component={TelaSobre} options={{ title: "Sobre o App" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


