# Transparência Fácil – MVP rápido

Este protótipo React Native (Expo) demonstra duas ações cidadãs em até 3 toques:

1. **Solicitar 2ª via de RG** – formulário simplificado que gera um protocolo mockado.
2. **Consultar gastos da cidade** – lista de despesas lida de um JSON mock (`assets/mock/gastos.json`).

> ⚠️ É apenas um *mock* de consumo de APIs públicas. Troque pelo seu backend/proxy posteriormente.

## Pré-requisitos

- Node 18+
- `npm` ou `yarn`
- Expo CLI (`npm i -g expo-cli`)

## Rodando

```bash
npm install
npx expo start
```

Abra o aplicativo com o **Expo Go** no seu celular (QR code) ou emulador.

## Estrutura

```
transparencia-app/
├── App.js                 # Navegação
├── screens/               # Telas do app
│   ├── HomeScreen.js
│   ├── RGSolicitarScreen.js
│   └── GastosScreen.js
└── assets/mock/           # Dados mockados
    ├── rg.json
    └── gastos.json
```

Sinta-se à vontade para adaptar textos, cores e ícones para acessibilidade e postar um vídeo curto no LinkedIn mostrando o fluxo 😉
