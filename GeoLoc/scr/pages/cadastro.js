import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as Location from "expo-location";
import { useUsuarios } from "../context/Usucontext";

export default function Cadastro({ navigation }) {
  const { adicionarUsuario } = useUsuarios();

  const [nome, setNome] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleCadastrar() {
    // Validação básica
    if (!nome.trim() || !rua.trim() || !numero.trim() || !cidade.trim() || !estado.trim()) {
      Alert.alert("Atenção", "Por favor, preencha todos os campos.");
      return;
    }

    setCarregando(true);

    try {
      // Monta o endereço completo para geocodificação
      const enderecoCompleto = `${rua}, ${numero}, ${cidade}, ${estado}, Brasil`;

      // ─────────────────────────────────────────────────────────────────────
      // GEOCODIFICAÇÃO: converte o endereço (texto) em coordenadas (lat/lon)
      //
      // Location.geocodeAsync() é fornecida pelo expo-location e usa
      // internamente a API de geocodificação do sistema operacional
      // (Apple Maps no iOS / Google Maps no Android).
      //
      // Ela retorna um array de objetos { latitude, longitude, altitude,
      // accuracy }. Usamos o primeiro resultado [0].
      // ─────────────────────────────────────────────────────────────────────
      const resultados = await Location.geocodeAsync(enderecoCompleto);

      if (!resultados || resultados.length === 0) {
        Alert.alert(
          "Endereço não encontrado",
          "Não foi possível localizar o endereço informado. Verifique os dados e tente novamente."
        );
        setCarregando(false);
        return;
      }

      const { latitude, longitude } = resultados[0];

      // Salva o usuário no contexto global
      adicionarUsuario({ nome, rua, numero, cidade, estado, latitude, longitude });

      Alert.alert(
        "Cadastro realizado!",
        `${nome} foi adicionado ao mapa.\n📍 ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
        [{ text: "Ver no mapa", onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      Alert.alert("Erro", "Ocorreu um erro ao geocodificar o endereço.");
      console.error(error);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.titulo}>Novo Usuário</Text>
        <Text style={styles.subtitulo}>
          Preencha os dados para exibir a localização no mapa
        </Text>

        {/* ── Seção: Dados pessoais ── */}
        <Text style={styles.secao}>DADOS PESSOAIS</Text>

        <Text style={styles.label}>Nome completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: João da Silva"
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        {/* ── Seção: Endereço ── */}
        <Text style={styles.secao}>ENDEREÇO</Text>

        <Text style={styles.label}>Rua / Avenida</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Av. Brasil"
          value={rua}
          onChangeText={setRua}
          autoCapitalize="words"
        />

        <Text style={styles.label}>Número</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: 123"
          value={numero}
          onChangeText={setNumero}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Cidade</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Franca"
          value={cidade}
          onChangeText={setCidade}
          autoCapitalize="words"
        />

        <Text style={styles.label}>Estado (sigla)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: SP"
          value={estado}
          onChangeText={(t) => setEstado(t.toUpperCase())}
          maxLength={2}
          autoCapitalize="characters"
        />

        {/* ── Botão de cadastro ── */}
        <TouchableOpacity
          style={[styles.botao, carregando && styles.botaoDesabilitado]}
          onPress={handleCadastrar}
          disabled={carregando}
        >
          {carregando ? (
            <View style={styles.botaoConteudo}>
              <ActivityIndicator color="#fff" size="small" />
              <Text style={styles.botaoTexto}>  Geocodificando...</Text>
            </View>
          ) : (
            <Text style={styles.botaoTexto}>📍  Cadastrar e Marcar no Mapa</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoCancelar} onPress={() => navigation.goBack()}>
          <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
        </TouchableOpacity>

        {/* Nota explicativa sobre geocodificação */}
        <View style={styles.info}>
          <Text style={styles.infoTexto}>
            ℹ️ A geocodificação usa{" "}
            <Text style={styles.negrito}>Location.geocodeAsync()</Text> do
            expo-location para converter o endereço digitado em coordenadas
            geográficas (latitude e longitude).
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: "#f5f7fa",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1a1a2e",
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 24,
  },
  secao: {
    fontSize: 11,
    fontWeight: "700",
    color: "#1a73e8",
    letterSpacing: 1.2,
    marginBottom: 10,
    marginTop: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dde3ec",
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 14,
    color: "#1a1a2e",
  },
  botao: {
    backgroundColor: "#1a73e8",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
    elevation: 3,
    shadowColor: "#1a73e8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  botaoDesabilitado: {
    backgroundColor: "#6da8f5",
  },
  botaoConteudo: {
    flexDirection: "row",
    alignItems: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  botaoCancelar: {
    marginTop: 12,
    alignItems: "center",
    paddingVertical: 10,
  },
  botaoCancelarTexto: {
    color: "#888",
    fontSize: 15,
  },
  info: {
    marginTop: 24,
    backgroundColor: "#e8f0fe",
    borderRadius: 10,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: "#1a73e8",
  },
  infoTexto: {
    fontSize: 13,
    color: "#444",
    lineHeight: 20,
  },
  negrito: {
    fontWeight: "700",
    color: "#1a73e8",
  },
});