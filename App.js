import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff', padding: 20 }}>

      {/* Imagem */}
      <View style={{ alignItems: 'center', marginTop: 50 }}>
        <Image
          source={require('./img/futebol.jpeg')}
          style={{ width: 220, height: 220, resizeMode: 'contain' }}
        />
      </View>

      {/* Título */}
      <Text style={{
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 30
      }}>
        Bem-vindo ao FutScore!
      </Text>

      {/* Texto */}
      <Text style={{
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        marginTop: 20,
        paddingHorizontal: 20
      }}>
        O FutebolApp foi criado para fãs de futebol acompanharem
        notícias, resultados dos jogos e estatísticas dos seus
        times favoritos de forma simples e rápida.
      </Text>

      {/* Botões */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 60
      }}>

        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: '#1e90ff',
            paddingVertical: 10,
            paddingHorizontal: 30,
            borderRadius: 25
          }}
        >
          <Text style={{ color: '#1e90ff', fontSize: 16 }}>
            Pular
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#1e90ff',
            paddingVertical: 10,
            paddingHorizontal: 30,
            borderRadius: 25
          }}
        >
          <Text style={{ color: '#fff', fontSize: 16 }}>
            Próximo
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}