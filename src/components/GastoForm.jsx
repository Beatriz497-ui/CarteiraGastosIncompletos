import { useState } from 'react'

import {
  View,
  TextInput,
  Pressable,
  Text,
  StyleSheet
} from 'react-native'

export default function GastoForm({
  onSalvar
}) {
  const [descricao, setDescricao] =
    useState('')

  const [valor, setValor] =
    useState('')

  const [categoria, setCategoria] =
    useState('')

  function salvar() {
    if (
      !descricao ||
      !valor ||
      !categoria
    ) {
      return
    }

    onSalvar({
      id: Date.now(),
      descricao,
      valor: Number(valor), // Garante que o valor vá como número para a soma funcionar
      categoria
    })

    setDescricao('')
    setValor('')
    setCategoria('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.tituloForm}>ADICIONAR DESPESAS</Text>
      <br></br>
      <TextInput
        style={styles.input} 
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Categoria"
        value={categoria}
        onChangeText={setCategoria}
      />

      <Pressable style={styles.botao} onPress={salvar}>
        <Text>Salvar Gasto</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  botao: {
    backgroundColor: '#7baaf5',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  }
})