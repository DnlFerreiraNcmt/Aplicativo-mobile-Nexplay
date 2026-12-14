// Importa React e o useState, que permite guardar e atualizar informações.
import React, { useState } from 'react';

// Importa os componentes necessários para construir a interface.
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

// Importa o componente responsável por controlar as telas.
import Rotas from './Rotas';

// Define como o Componente principal do aplicativo.
export default function App() {

  // Guarda qual tela está aberta.
  const [tela, setTela] = useState('Home');

  // Guarda a lista de jogos favoritos.
  const [favoritos, setFavoritos] = useState([]);

  // Guarda a lista de jogos do carrinho.
  const [carrinho, setCarrinho] = useState([]);

  // ADICIONAR OU REMOVER FAVORITO
  function alternar(jogo) {

    // Verifica se o jogo já está nos favoritos.
    const existe = favoritos.some(
      item => item.id === jogo.id
    );

    // Se já existe, remove o jogo da lista.
    if (existe) {

      setFavoritos(atual =>
        atual.filter(item => item.id !== jogo.id)
      );

    // Se não existe, adiciona o jogo à lista. [...] serve para copiar os elementos de uma lista.
    } else {

      setFavoritos(atual => [...atual, jogo]);

    }
  }

  // ADICIONAR JOGO AO CARRINHO
  function adicionar(jogo) {

    // Verifica se o jogo já está no carrinho.
    const existe = carrinho.some(
      item => item.id === jogo.id
    );

    // Impede que o mesmo jogo seja adicionado duas vezes.
    if (existe) {

      // Mostra um aviso ao usuário.
      Alert.alert(
        'NexPlay',
        'Esse jogo já está no carrinho!'
      );

    } else {

      // Adiciona o jogo à lista do carrinho.
      setCarrinho(atual => [...atual, jogo]);

      // Confirma que o jogo foi adicionado.
      Alert.alert(
        'NexPlay',
        'Jogo adicionado ao carrinho!'
      );

    }
  }

  // REMOVER JOGO DO CARRINHO
  function remover(id) {

    // Cria uma nova lista sem o jogo que possui esse ID.
    setCarrinho(atual =>
      atual.filter(item => item.id !== id)
    );

  }

  // OPÇÕES DO MENU INFERIOR
  const menu = [
    { nome: 'Home', icone: '🏠' },
    { nome: 'Jogos', icone: '🎮' },
    { nome: 'Favoritos', icone: '❤️' },
    { nome: 'Carrinho', icone: '🛒' },
    { nome: 'Sobre', icone: 'ℹ️' }
  ];

  // Retorna a interface principal do aplicativo.
  return (

    <View style={estilos.container}>

      {/* CABEÇALHO */}
      <View style={estilos.header}>

        <Text style={estilos.logo}>
          🎮 NexPlay
        </Text>

        <Text style={estilos.sublogo}>
          Sua loja de jogos
        </Text>

      </View>

      {/* CONTEÚDO DAS PÁGINAS */}
      <View style={estilos.conteudo}>

        {/* Envia as informações do App.js para o Rotas.js. */}
        <Rotas
          tela={tela}
          favoritos={favoritos}
          carrinho={carrinho}
          adicionar={adicionar}
          alternar={alternar}
          remover={remover}
        />

      </View>

      {/* MENU INFERIOR */}
      <View style={estilos.menu}>

        {/* Percorre as opções do menu e cria um botão para cada uma. */}
        {menu.map(item => (

          <TouchableOpacity
            key={item.nome}
            style={estilos.menuItem}

            // Ao tocar, muda a tela atual.
            onPress={() => setTela(item.nome)}
          >

            {/* Mostra o ícone da opção. */}
            <Text style={estilos.icone}>
              {item.icone}
            </Text>

            {/* Mostra o nome da opção e destaca a tela atual. */}
            <Text
              style={[
                estilos.textoMenu,
                tela === item.nome && estilos.ativo
              ]}
            >
              {item.nome}
            </Text>

            {/* Mostra um contador somente no botão Carrinho,
                e apenas quando existe pelo menos um jogo. São notificações
                da quantidade de jogos selecionados no Carrinho. 
                &&: verifica se as duas condições precisam ser verdadeiras.*/} 
            {item.nome === 'Carrinho' &&
              carrinho.length > 0 && (

              <View style={estilos.contador}>
                <Text style={estilos.numero}>
                  {carrinho.length}
                </Text>
              </View>

            )}

          </TouchableOpacity>

        ))}

      </View>

    </View>

  );
}

// ESTILIZAÇÃO
// Define a aparência dos elementos do aplicativo.
const estilos = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#101827'
  },

  header: {
    backgroundColor: '#17243A',
    paddingTop: 45,
    paddingBottom: 15,
    alignItems: 'center'
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold'
  },

  sublogo: {
    color: '#AAB8CC',
    fontSize: 13,
    marginTop: 4
  },

  conteudo: {
    flex: 1,
    padding: 15
  },

  menu: {
    flexDirection: 'row',
    backgroundColor: '#17243A',
    justifyContent: 'space-around',
    paddingTop: 12,
    paddingBottom: 22
  },

  menuItem: {
    flex: 1,
    alignItems: 'center'
  },

  icone: {
    fontSize: 19
  },

  textoMenu: {
    color: '#AAB8CC',
    fontSize: 10,
    marginTop: 5
  },

  ativo: {
    color: '#55D99B',
    fontWeight: 'bold'
  },

  contador: {
    position: 'absolute',
    top: -7,
    right: 7,
    backgroundColor: '#B83D4B',
    borderRadius: 10,
    paddingHorizontal: 5
  },

  numero: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold'
  }

});
