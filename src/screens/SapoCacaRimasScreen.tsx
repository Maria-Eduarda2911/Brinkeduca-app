import React from 'react';
import { Platform, SafeAreaView, View } from 'react-native';
import { WebView } from 'react-native-webview';
import Button from '../components/Button';
import { styles } from '../styles/appStyles';

type Props = { onVoltar: () => void };

export default function SapoCacaRimasScreen({ onVoltar }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.gameWrapper}>
        <View style={styles.gameHeader}>
          <Button variant="secondary" onPress={onVoltar}>
            ← Voltar aos Jogos
          </Button>
        </View>
        <View style={styles.gameFrame}>
          {Platform.OS === 'web' ? (
            <iframe
              title="Sapo Caça-Rimas"
              src={require('../../games/sapo_caca_rimas.html')}
              style={{ width: '100%', height: '100%', border: 0, backgroundColor: '#0d0a14' }}
            />
          ) : (
            <WebView
              source={require('../../games/sapo_caca_rimas.html')}
              style={styles.gameWebView}
              javaScriptEnabled
              domStorageEnabled
              originWhitelist={['*']}
              scrollEnabled={false}
              bounces={false}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
