
import React from 'react';

import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function Sobre() {

  return (
    <View style={estilos.container}>

      <Text style={estilos.logo}>
        🎮 NexPlay
      </Text>

      <Text style={estilos.titulo}>
        Sobre o aplicativo
      </Text>

      <Text style={estilos.descricao}>
        O NexPlay é uma loja virtual de jogos,
        desenvolvida para oferecer praticidade
        na exploração de diferentes títulos.
      </Text>

      <Text style={estilos.descricao}>
        O usuário pode visualizar jogos,
        adicionar favoritos e organizar suas
        escolhas em um carrinho.
      </Text>

      <Text style={estilos.versao}>
        NexPlay - Versão 1.0
      </Text>

    </View>
  );
}

const estilos = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25
  },

  titulo: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold'
  },

  descricao: {
    color: '#AAB8CC',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 18
  },

  versao: {
    color: '#55D99B',
    fontWeight: 'bold',
    marginTop: 30
  }

});
