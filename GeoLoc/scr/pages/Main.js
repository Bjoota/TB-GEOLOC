import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
import useLocation from "../hooks/useLocation";
import { useUsuarios } from "../context/Usucontext";

export default function Main({ navigation }) {
  const { coords, errorMsg } = useLocation();
  const { usuarios } = useUsuarios();

  if (errorMsg) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{errorMsg}</Text>
      </View>
    );
  }

  if (!coords) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1a73e8" />
        <Text style={styles.loadingText}>Carregando localização...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: coords.latitude,
          longitude: coords.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation={true}
      >
        {/* Marcadores de usuários cadastrados */}
        {usuarios.map((u) => (
          <Marker
            key={u.id}
            coordinate={{ latitude: u.latitude, longitude: u.longitude }}
            title={u.nome}
            description={`${u.rua}, ${u.numero} — ${u.cidade}/${u.estado}`}
            pinColor="#1a73e8"
          />
        ))}
      </MapView>

      {/* Botão flutuante de cadastro */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("Cadastro")}
      >
        <Text style={styles.fabText}>＋ Cadastrar Usuário</Text>
      </TouchableOpacity>

      {/* Contador de usuários */}
      {usuarios.length > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {usuarios.length} usuário{usuarios.length > 1 ? "s" : ""} no mapa
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
    color: "#555",
  },
  errorText: {
    fontSize: 15,
    color: "red",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  fab: {
    position: "absolute",
    bottom: 36,
    alignSelf: "center",
    backgroundColor: "#1a73e8",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 32,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  fabText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  badge: {
    position: "absolute",
    top: 16,
    alignSelf: "center",
    backgroundColor: "rgba(26,115,232,0.9)",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
});