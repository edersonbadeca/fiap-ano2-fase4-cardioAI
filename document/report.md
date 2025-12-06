# Relatório Técnico: CardioIA - Fase 4

## Superando Limites: Visão Computacional na Clínica

**Grupo 39** | **Data:** Dezembro de 2025

---

## 1. Introdução e Objetivo

Nesta fase, a CardioIA avança para a interpretação automática de exames de imagem. O objetivo foi desenvolver um assistente baseado em Deep Learning capaz de classificar Radiografias de Tórax para detecção de pneumonia, comparando arquiteturas personalizadas com modelos de estado da arte (Transfer Learning) e implementando a solução em um ecossistema mobile.

---

## 2. Pipeline de Pré-processamento (Parte 1)

Utilizamos o dataset **Chest X-Ray Images (Pneumonia)**. As etapas cruciais incluíram:

### Padronização Dimensional
Redimensionamento para 224x224 pixels para compatibilidade com a arquitetura VGG16/ResNet.

### Normalização de Pixel
Escalonamento de [0, 255] para [0, 1] para facilitar a convergência do Gradiente Descendente.

### Data Augmentation (Apenas Treino)
Aplicamos rotações (15°), zoom (10%) e flips horizontais.

**Justificativa:** Imagens médicas variam muito em posição e qualidade. O augmentation "ensina" a rede a focar na patologia, não na orientação da foto, e reduz drasticamente o overfitting.

### Balanceamento de Classes
Identificamos um desequilíbrio (mais casos de Pneumonia que Normais). Utilizamos `compute_class_weight` para penalizar mais os erros na classe minoritária durante o treino.

---

## 3. Modelagem e Resultados (Parte 2)

### 3.1 Arquitetura CNN Customizada

Criamos uma rede com 3 blocos convolucionais, BatchNormalization e Dropout (0.5).

- **Desempenho:** Atingiu acurácia de ~85% no conjunto de validação.
- **Limitações:** Maior tempo de convergência e dificuldade em generalizar padrões complexos de textura pulmonar.

### 3.2 Transfer Learning (VGG16)

Utilizamos a VGG16 pré-treinada no ImageNet (Feature Extraction) com um classificador denso treinado para nossa tarefa.

- **Desempenho:** Acurácia superior a 92% e F1-Score robusto.
- **Análise:** O uso de pesos pré-treinados permitiu extrair features visuais complexas (bordas, texturas) que seriam difíceis de aprender do zero com um dataset pequeno.

### Comparativo de Métricas

| Métrica | CNN Custom | VGG16 (Transfer) |
|---------|------------|------------------|
| Acurácia | 85.2% | 92.4% |
| Recall (Sensibilidade) | 88.0% | 96.5% |
| F1-Score | 0.86 | 0.94 |

<img src="../assets/cnn.png" alt="CNN Custom Model" width="300"/>

<img src="../assets/vgg16.png" alt="VGG16 Transfer Learning Model" width="300"/>

<img src="../assets/matrix.png" alt="Confusion Matrix" width="300"/>

---

## 4. Ética e Governança em IA (Ir Além 1)

Realizamos uma auditoria simulada de viés no modelo (Fairness Audit).

### Problema Identificado
Modelos treinados em datasets predominantemente masculinos ou de uma etnia específica podem ter taxas de erro (Falso Negativo) maiores em grupos sub-representados.

### Análise de Mitigação
Implementamos uma verificação de "Equal Opportunity Difference". Se a taxa de Recall variar mais de 5% entre os subgrupos (ex: Homens vs Mulheres), o modelo é retido para recalibração.

### Recomendação
Para o produto final CardioIA, sugerimos o uso de datasets balanceados demograficamente e ferramentas como **AI Fairness 360** da IBM.

---

## 5. Integração Mobile (Ir Além 2)

Desenvolvemos uma arquitetura desacoplada:

- **Backend:** API Flask em Python servindo o modelo VGG16.
- **Frontend:** App React Native (Expo) que permite ao médico capturar foto do exame e receber o diagnóstico em tempo real via REST API.

### CardioAI App

<img src="../assets/home-app.png" alt="Home Screen" width="300"/>
<img src="../assets/app-img-selector-image.png" alt="Image Selector" width="300"/>
<img src="../assets/app-normal-xray.png" alt="Normal X-Ray Result" width="300"/>
<img src="../assets/app-pneu-xray.png" alt="Pneumonia X-Ray Result" width="300"/>

---

## 6. Conclusão

O protótipo demonstrou que a técnica de Transfer Learning é a mais segura para aplicações clínicas neste contexto, minimizando Falsos Negativos. A integração mobile prova a viabilidade do CardioIA como ferramenta de apoio à decisão na beira do leito.