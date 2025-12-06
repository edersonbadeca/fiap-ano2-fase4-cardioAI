# FIAP - Faculdade de Informática e Administração Paulista

<p align="center">
<a href= "https://www.fiap.com.br/"><img src="assets/logo-fiap.png" alt="FIAP - Faculdade de Informática e Admnistração Paulista" border="0" width=40% height=40%></a>
</p>

<br>

# CardioAI

## Grupo 39

## 👨‍🎓 Integrantes

- <a href="https://www.linkedin.com/in/ederson-badeca">Ederson Badeca</a>

## 👩‍🏫 Professores

### Tutor(a)

- <a href="https://www.linkedin.com/company/inova-fusca">Leonardo Ruiz Orabona</a>

### Coordenador(a)

- <a href="https://www.linkedin.com/company/inova-fusca">André Godoi Chiovato</a>

## 📜 Descrição

O projeto CardioAI entra em uma nova etapa focada na Visão Computacional e no suporte avançado ao diagnóstico médico. Nesta Fase 4, o objetivo principal foi desenvolver e implementar algoritmos de Deep Learning capazes de interpretar exames de imagem (especificamente Radiografias de Tórax) para auxiliar na detecção de anomalias como Pneumonia.

A solução consiste em três pilares tecnológicos integrados:

Pipeline de Inteligência Artificial: Desenvolvimento de modelos preditivos utilizando TensorFlow/Keras. Foram comparadas duas abordagens: uma CNN (Rede Neural Convolucional) customizada treinada do zero e uma arquitetura baseada em Transfer Learning (VGG16), que demonstrou performance superior (Acurácia > 92%). O pipeline inclui pré-processamento avançado, data augmentation e auditoria de viés (Fairness).

Backend Server (API): Uma API RESTful desenvolvida em Flask (Python) que serve o modelo treinado, permitindo inferências em tempo real.

Aplicação Mobile: Um aplicativo desenvolvido em React Native (Expo) que permite ao profissional de saúde capturar ou carregar imagens de exames e receber uma segunda opinião da IA instantaneamente na palma da mão.

Esta entrega demonstra não apenas a viabilidade técnica do uso de IA na triagem cardiorrespiratória, mas também aborda requisitos não-funcionais críticos como ética no uso de dados (mitigação de vieses) e experiência do usuário (UX Mobile)

## Link para o colab
https://colab.research.google.com/drive/1tTO_sxxSfSZ0AIlqb8eplGqc_SxQqUv0?usp=sharing

## Link do Relatório

[relatório](./document/report.md)

## 📁 Estrutura de pastas


entre os arquivos e pastas presentes na raiz do projeto, definem-se:

<b>.github</b>: Nesta pasta ficarão os arquivos de configuração específicos do GitHub que ajudam a gerenciar e automatizar processos no repositório.

<b>assets</b>: aqui estão os arquivos relacionados a elementos não-estruturados deste repositório, como imagens do dataset de exemplo ou logos.

<b>config</b>: Posicione aqui arquivos de configuração que são usados para definir parâmetros e ajustes do projeto.

<b>document</b>: aqui estão todos os documentos do projeto, incluindo o Relatório Técnico detalhado e análises de métricas.
<b>scripts</b>: Scripts auxiliares para preparação do ambiente.

<b>src</b>: Todo o código fonte criado para o desenvolvimento do projeto:

<b>training/</b>: Contém o notebook CardioAI_data_pipeline_V1.ipynb (Pipeline de Treino e Validação).
ou se preferir a versão em script, utilize o arquivo cardioai_data_pipeline_v1.py

<b>backend/</b>: Contém o servidor app.py e o arquivo de modelo cardio_ia_vgg16.h5.

<b>mobile/<b>: Contém o código do aplicativo React Native entregues pelo Expo.

<b>README.md</b>: arquivo que serve como guia e explicação geral sobre o projeto (o mesmo que você está lendo agora).


### CardioAI App

<img src="./assets/home-app.png" alt="Home Screen" width="300"/>
<img src="./assets/app-img-selector-image.png" alt="Image Selector" width="300"/>
<img src="./assets/app-normal-xray.png" alt="Normal X-Ray Result" width="270"/>
<img src="./assets/app-pneu-xray.png" alt="Pneumonia X-Ray Result" width="300"/>

## 🔧 Como executar o código

## Pré-requisitos

- **Python 3.8+** com as seguintes bibliotecas:
  - tensorflow
  - flask
  - flask-cors
  - numpy
  - pillow
  - scikit-learn
  - matplotlib

- **Node.js (LTS)** e **Expo CLI**

- **Dataset**: [Chest X-Ray Images (Pneumonia) do Kaggle](https://www.kaggle.com/)

---

## Passo 1: Treinamento do Modelo (Opcional se já tiver o .h5)

1. Acesse a pasta `src/training`

2. Execute o script no Google Colab ou localmente (GPU recomendada):
   ```bash
   python cardio_ia_pro_training.py
   ```

3. Isso gerará o arquivo `cardio_ia_vgg16.h5`

---

## Passo 2: Executar o Backend (API)

1. Mova o arquivo `cardio_ia_vgg16.h5` gerado para a pasta `src/backend`

2. Instale as dependências:
   ```bash
   pip install flask flask-cors tensorflow pillow
   ```

3. Inicie o servidor:
   ```bash
   python backend_server.py
   ```

4. O servidor iniciará em `http://0.0.0.0:5000`

---

## Passo 3: Executar o App Mobile

1. Acesse a pasta `src/mobile`

2. Instale as dependências:
   ```bash
   npm install
   npx expo install expo-image-picker axios
   ```

3. No arquivo `App.js`, atualize a constante `API_URL` com o IP da sua máquina local:
   ```javascript
   // Exemplo: http://192.168.1.10:5000/predict
   ```

4. Inicie o app:
   ```bash
   npx expo start -c
   ```

5. Escaneie o QR Code com o app **Expo Go** (Android/iOS) ou pressione `i` para abrir no Simulador iOS



*Acrescentar as informações necessárias sobre pré-requisitos (IDEs, serviços, bibliotecas etc.) e instalação básica do projeto, descrevendo eventuais versões utilizadas. Colocar um passo a passo de como o leitor pode baixar o seu código e executá-lo a partir de sua máquina ou seu repositório. Considere a explicação organizada em fase.*

## 🗃 Histórico de lançamentos

## 📋 Licença

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/agodoi/template">MODELO GIT FIAP</a> por <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://fiap.com.br">Fiap</a> está licenciado sobre <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>
