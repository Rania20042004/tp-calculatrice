import React, { useState } from "react";
import { View, Text, TextInput, Button, Pressable, StyleSheet } from "react-native";

export default function App() {
  const [val1, setVal1] = useState("");
  const [val2, setVal2] = useState("");
  const [operator, setOperator] = useState(null);
  const [result, setResult] = useState("");

  const calculer = () => {
    const nombre1 = parseFloat(val1);
    const nombre2 = parseFloat(val2);

    if (isNaN(nombre1) || isNaN(nombre2)) {
      setResult("Veuillez entrer deux nombres valides.");
      return;
    }

    let r = 0;

    switch (operator) {
      case "+":
        r = nombre1 + nombre2;
        break;
      case "-":
        r = nombre1 - nombre2;
        break;
      case "*":
        r = nombre1 * nombre2;
        break;
      default:
        setResult("Veuillez choisir une opération.");
        return;
    }

    setResult("Résultat : " + r);
  };

  const clearAll = () => {
    setVal1("");
    setVal2("");
    setOperator(null);
    setResult("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP - Calculatrice</Text>

      {/* Champ 1 */}
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Entrez une valeur"
        value={val1}
        onChangeText={setVal1}
      />

      {/* Champ 2 */}
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Entrez une valeur"
        value={val2}
        onChangeText={setVal2}
      />

      {/* Boutons opérateurs */}
      <View style={styles.row}>
        <Pressable style={styles.opBtn} onPress={() => setOperator("+")}>
          <Text style={styles.opText}>+</Text>
        </Pressable>

        <Pressable style={styles.opBtn} onPress={() => setOperator("-")}>
          <Text style={styles.opText}>-</Text>
        </Pressable>

        <Pressable style={styles.opBtn} onPress={() => setOperator("*")}>
          <Text style={styles.opText}>*</Text>
        </Pressable>
      </View>

      {/* Bouton Calculer */}
      <Button title="Calculer" onPress={calculer} />

      {/* Affichage du résultat */}
      {result !== "" && (
        <Text style={styles.result}>{result}</Text>
      )}

      {/* Bouton Clear */}
      <Button title="Clear" color="red" onPress={clearAll} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold"
  },
  input: {
    borderWidth: 1,
    borderColor: "#555",
    marginBottom: 10,
    padding: 10,
    borderRadius: 6
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20
  },
  opBtn: {
    backgroundColor: "#4287f5",
    padding: 10,
    borderRadius: 6
  },
  opText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold"
  },
  result: {
    marginVertical: 20,
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold"
  }
});

