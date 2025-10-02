import { ScrollView, StyleSheet, Text, View } from 'react-native';
import api from './src/services/Api';
import React,{useEffect, useState} from 'react';
import { FlatList } from 'react-native';

import Pessoa from './src/components/Pessoa';

export default function App() {
  const [usuarios, setUsuarios]=useState([]);

  useEffect(()=> {
    async function chamadaAPI() {
      try{
        const response = await api.get('/users');
        setUsuarios(response.data);
    
      }catch(error){
        console.error('Erro na chamada da API: ', error);
      }      
    }
      chamadaAPI();
  },[]);

  return (
   
   <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Usuários</Text>

      <FlatList
        data={usuarios}
        keyExtractor={(item)=> item.id.toString()}
        renderItem={({item})=> <Pessoa data={item}/>}
      />

      {/* <ScrollView>
        {usuarios.map((user)=>(
          <View style={styles.card}key={user.id}>
            <Text style={styles.titulo}>Nome: {user.name}</Text>
            <Text style={styles.outrosTextos}>E-mail: {user.email}</Text>  
            <Text style={styles.outrosTextos}>Nick: {user.username}</Text> 
          </View>
        ))}  
        
      </ScrollView>   */}

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    marginTop: 40,
    padding: 20,
    justifyContent: 'center',
  },

  titulo:{
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center'
  },

  card: {
    padding: 15,
    marginBottom: 10,
    borderRadius: 8
  },
  nome:{
    fontSize: 18,
    fontWeight: 'bold'
  },

  outrosTextos:{
    fontSize: 14,
    color: 'gray'
  },
});
