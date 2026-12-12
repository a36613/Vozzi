# Arquitetura do Vozzi (para quem vai mexer no código)

## Regra de ouro

Cada pasta tem um papel. O código só "desce" nesta ordem:

```
screens  ->  components
   |
   v
 hooks   ->  services  ->  config (Firebase)
   \            |
    \--------> utils
```

- `screens/` e `components/` desenham a interface. Não falam com o Firestore diretamente (a única exceção são os ecrãs de login e registo, que chamam o Firebase Auth).
- `hooks/` guardam estado do React e ligam os ecrãs aos services.
- `services/` falam com o mundo de fora: Firestore, Gemini, voz do navegador.
- `utils/` são funções puras (entra valor, sai valor). Não usam React nem Firebase.
- `config/` inicializa o Firebase uma única vez.

## Mapa das pastas

```
src/
  main.jsx                 arranque: desenha <App /> no #root
  App.jsx                  decide que ecrã aparece (login, painel, formulário, perfil)

  config/
    firebase.js            initializeApp, App Check, Auth e Firestore

  services/                acesso a dados e APIs (sem React)
    buttonsService.js      ler, criar, editar e apagar botões
    profileService.js      ler e gravar o perfil users/{uid}
    ai.js                  normalização de frases com o Gemini
    speech.js              voz do navegador (Web Speech API)
    errors.js              tradução de erros do Firebase para português

  hooks/                   estado reutilizável do React
    useAuth.js             quem tem sessão iniciada
    useProfile.js          nome do perfil (e grava o nome do registo)
    useButtons.js          lista de botões em tempo real
    useMessage.js          mensagem que está a ser montada (chips, texto)
    useSpeech.js           falar / parar e o estado "a falar"

  utils/                   funções puras
    text.js                emojis, palavras, espaços
    colors.js              paleta e cor de fundo dos cartões
    validation.js          limites dos campos e mensagens de erro

  components/              peças de interface usadas em vários ecrãs
    Alert, Field, PasswordInput, Logo, SuccessScreen, EmojiKeyboard

  screens/                 um ecrã por pasta, com as suas peças
    auth/                  LoginScreen, RegisterScreen
    dashboard/             Dashboard, ButtonGrid, ButtonCard, MessagePanel
    button-form/           ButtonForm, SymbolField, ColorPicker, ButtonPreview
    profile/               ProfileScreen

  styles/
    index.css              importa os outros pela ordem certa (a ordem importa!)
    tokens.css             variáveis de cor e medida
    ...                    um ficheiro por zona da app
    responsive.css         regras de ecrã grande; tem de ficar em último
```


## Antes de enviar uma alteração

1. `npm run build` tem de terminar sem erros.
2. Se mexeste em `firestore.rules`: `npm run test:rules` (precisa de Java e da Firebase CLI).
3. Testa no navegador: login, criar botão, montar frase com 2 botões, Falar, Copiar, editar e apagar.
4. Nunca envies o ficheiro `.env` para o Git. Usa o `.env.example` como modelo.
