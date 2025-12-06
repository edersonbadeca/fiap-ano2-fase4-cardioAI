import axios from 'axios';
import * as DocumentPicker from 'expo-document-picker';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Não use 'localhost' se estiver testando no celular físico via Expo
const API_URL = 'http://localhost:8080/predict'; 

export default function App() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const pickImage = async () => {
    console.log('pickImage function called!');
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*'],
        copyToCacheDirectory: true,
      });

      console.log('Document picker result:', result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        setImage(asset.uri);
        setResult(null); // Limpar resultado anterior
        console.log('Image selected:', asset.uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Erro', 'Não foi possível carregar a imagem.');
    }
  };

  const analyzeImage = async () => {
    if (!image) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', {
      uri: image,
      type: 'image/jpeg',
      name: 'exame.jpg',
    });

    try {
      const response = await axios.post(API_URL, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível conectar ao servidor CardioIA.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>CardioIA Mobile</Text>
        <Text style={styles.subtitle}>Assistente de Diagnóstico por Imagem</Text>
      </View>

      <View style={styles.card}>
        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Selecione um Raio-X</Text>
          </View>
        )}

        <TouchableOpacity 
          style={styles.buttonOutline} 
          onPress={() => {
            console.log('Button pressed!');
            pickImage();
          }}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonOutlineText}>Carregar Imagem</Text>
        </TouchableOpacity>

        {image && (
          <TouchableOpacity 
            style={[styles.buttonPrimary, loading && styles.buttonDisabled]} 
            onPress={analyzeImage}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.buttonPrimaryText}>Analisar com IA</Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      {result && (
        <View style={[styles.resultCard, result.label === 'PNEUMONIA' ? styles.borderDanger : styles.borderSafe]}>
          <Text style={styles.resultLabel}>Resultado da Análise</Text>
          <Text style={[styles.diagnosis, result.label === 'PNEUMONIA' ? styles.textDanger : styles.textSafe]}>
            {result.label}
          </Text>
          <Text style={styles.confidence}>Confiança: {result.confidence}</Text>
          <Text style={styles.disclaimer}>*Esta é uma ferramenta de auxílio. Consulte um médico.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F8FAFC', padding: 20, alignItems: 'center', paddingTop: 60 },
  header: { marginBottom: 30, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1E293B' },
  subtitle: { fontSize: 14, color: '#64748B' },
  card: { width: '100%', backgroundColor: '#FFF', borderRadius: 20, padding: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, marginBottom: 20 },
  previewImage: { width: '100%', height: 250, borderRadius: 12, marginBottom: 20, resizeMode: 'cover' },
  placeholder: { width: '100%', height: 250, backgroundColor: '#F1F5F9', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderStyle: 'dashed', borderWidth: 2, borderColor: '#CBD5E1' },
  placeholderText: { color: '#94A3B8', fontWeight: '500' },
  buttonOutline: { padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#3B82F6', alignItems: 'center', marginBottom: 10 },
  buttonOutlineText: { color: '#3B82F6', fontWeight: 'bold' },
  buttonPrimary: { padding: 15, borderRadius: 12, backgroundColor: '#3B82F6', alignItems: 'center' },
  buttonPrimaryText: { color: '#FFF', fontWeight: 'bold' },
  buttonDisabled: { opacity: 0.7 },
  resultCard: { width: '100%', padding: 20, backgroundColor: '#FFF', borderRadius: 16, borderWidth: 2 },
  borderSafe: { borderColor: '#10B981' },
  borderDanger: { borderColor: '#EF4444' },
  resultLabel: { fontSize: 12, color: '#64748B', textTransform: 'uppercase', fontWeight: 'bold' },
  diagnosis: { fontSize: 24, fontWeight: 'bold', marginVertical: 5 },
  textSafe: { color: '#10B981' },
  textDanger: { color: '#EF4444' },
  confidence: { fontSize: 16, color: '#334155' },
  disclaimer: { marginTop: 10, fontSize: 10, color: '#94A3B8', fontStyle: 'italic' }
});