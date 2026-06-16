import { View, FlatList, Text, Pressable, StyleSheet } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { useState, useCallback } from 'react';
import GastoItem from '../src/components/GastoItem';
import { buscarGastos, salvarGastos } from '../src/storage/gastoStorage';
import { formatarMoeda } from '../src/utils/formatador'; // Importado para formatar a soma total

export default function Home() {
  const [gastos, setGastos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      carregar();
    }, [])
  );

  async function carregar() {
    const lista = await buscarGastos();
    setGastos(lista);
  }

  async function excluir(id) {
    const novaLista = gastos.filter(item => item.id !== id);
    setGastos(novaLista);
    await salvarGastos(novaLista);
  }

  //Somar todos os valores numéricos da lista
  const totalValor = gastos.reduce((acc, item) => acc + Number(item.valor || 0), 0);

  return (
        <View style={styles.container}>
          <h1>Resumo Financeiro</h1>
      <Pressable onPress={() => router.push('/cadastrar')}>
        <Text style={styles.novoGasto}>+ Novo Gasto</Text>
      </Pressable>

      {/*  Exibindo o total de registros e o valor somado */}
      <Text style={styles.totalGastos}>
        Total de registros: {gastos.length} {"\n"}
        Total gasto: {formatarMoeda(totalValor)}
      </Text>

      <FlatList
        data={gastos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <GastoItem gasto={item} onExcluir={excluir} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    padding: 20
  },
  novoGasto: {
   backgroundColor: '#2180f3',
    marginTop: 30,
    padding: 15,
    borderRadius: 10,  
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center' // Centralizar o texto do botão
  },
  totalGastos: {
    fontSize: 16,
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold'
  }
});