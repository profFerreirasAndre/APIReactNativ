import React from "react";
import { Text, View, StyleSheet } from "react-native";

function Pessoa({data}){
return(
    <View style={styles.box}>
        <Text style={styles.texto}>Nome: {data.name}</Text>
        <Text style={styles.texto}>E-mail: {data.email}</Text>
        <Text style={styles.texto}>Nick: {data.username}</Text>
    </View>

    );
}

const styles = StyleSheet.create({
    box:{
        backgroundColor: '#f1f1f1',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8
    },

    texto:{
        fontSize: 16,
        color: '#333'
    }

});

export default Pessoa;