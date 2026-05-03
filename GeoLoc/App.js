import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";

import Main from "./scr/pages/Main";
import Cadastro from "./scr/pages/cadastro";
import { UsuariosProvider } from "./scr/context/Usucontext";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <UsuariosProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#1a73e8" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "700" },
          }}
        >
          <Stack.Screen
            name="Mapa"
            component={Main}
            options={{ title: "🗺️  Mapa de Usuários" }}
          />
          <Stack.Screen
            name="Cadastro"
            component={Cadastro}
            options={{ title: "📝  Cadastrar Usuário" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </UsuariosProvider>
  );
}