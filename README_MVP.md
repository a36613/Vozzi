### Pré-requisitos

- Windows, macOS ou Linux.
- [Node.js](https://nodejs.org/) e npm. Usa uma versão Node.js LTS atual.
- [Visual Studio Code](https://code.visualstudio.com/) ou outro editor de código que suporte essas features do projeto.
- Uma conta Google para o Firebase, e logar na firebase no browser.

- A Firebase CLI para publicar Firebase Hosting e a função.

### Verificar Node.js e npm

Abre PowerShell ou o terminal integrado do VS Code. Executa estes comandos na pasta do projeto `Vozzi`:

```powershell
node --version
npm --version
```

O primeiro mostra a versão do Node.js, para confirmar que está mesmo instalado; o segundo mostra a versão do npm, que instala dependências JavaScript e também confirma q está instalado.

### Abrir e instalar

Abre a pasta do Vozzi no VS Code. No terminal integrado, confirma que estás nessa pasta e executa:

```powershell
npm install
```

Este comando instala os modulos para React, Firebase, Vite e as ferramentas de desenvolvimento descritas em `package.json` para conseguir rodar o programa com todas as duncionalidades.

### Executar localmente

No caminho da raiz do projeto inicia o servidor de desenvolvimento:

```powershell
npm run dev
```

O Vite mostra um endereço local, normalmente `http://localhost:5173`, (se nao for esse, ele indica em qual abre quando é executado, é só copiar).

Antes de usar a página, configura o Firebase na Fase 2. Sem essa configuração, a página explica como a completar.

## Fase 2 — Configurar o Firebase

Firebase é o conjunto de serviços de backend da aplicação. Neste projeto, Authentication gere as contas (email e palavra-passe), Firestore guarda os botões e o AI Logic liga a app ao Gemini.


### Configurar o frontend

Na raiz do projeto, cria o ficheiro local ignorado pelo Git:

nome do ficheiro: .env


```dotenv
# Chave de API web do Firebase: identifica o projeto nas chamadas ao Firebase
VITE_FIREBASE_API_KEY=AIzaSyCR9xMRVGI83D7QmApag6NNgeNnDHJfyX8
# Domínio usado pelo Firebase Authentication no login
VITE_FIREBASE_AUTH_DOMAIN=vozzi-40d01.firebaseapp.com
# ID único do projeto no Firebase
VITE_FIREBASE_PROJECT_ID=vozzi-40d01
# Bucket do Cloud Storage, onde ficam os arquivos enviados
VITE_FIREBASE_STORAGE_BUCKET=vozzi-40d01.firebasestorage.app
# ID do remetente no Cloud Messaging, usado em notificações push (é o número do projeto)
VITE_FIREBASE_MESSAGING_SENDER_ID=859394446994
# ID do app web registrado no Firebase
VITE_FIREBASE_APP_ID=1:859394446994:web:ea2603fa0e0bf87d26784b
# Só para desenvolvimento: token de depuração do App Check, para testar em localhost (não usar em produção)
VITE_APPCHECK_DEBUG_TOKEN=0D069EE5-269D-4CFC-B87E-45D07CE61AE4
# Opcional, para produção: ID da chave reCAPTCHA Enterprise (como e opcional nao colocamos)
VITE_RECAPTCHA_ENTERPRISE_SITE_KEY=
```

### Ativar email e palavra-passe

1. Na consola, abre **Authentication > Começar**.
2. Em **Método de início de sessão**, ativa **Email/palavra-passe** e guarda.
3. Inicia a aplicação. Aparece o ecrã de entrada com **Entrar**, **Ainda não tenho conta** e **Esqueci-me da palavra-passe**.

O email e a palavra-passe ficam no **Authentication**. O Firebase gera o UID (uma sequência aleatória de caracteres), que é também o ID do documento `users/{uid}` no Firestore, onde só se guarda o `name`. A palavra-passe nunca é escrita no Firestore nem é visível na consola; só pode ser trocada pelo link de recuperação.

### Criar Cloud Firestore

1. Abre **Firestore Database > Criar base de dados**.
2. Escolhe o modo de produção. Não publiques regras abertas.
3. Escolhe cuidadosamente a localização: pode ser difícil alterá-la mais tarde e deve ficar próxima dos utilizadores.
4. Publica as regras incluídas no ficheiro `firestore.rules`:

```powershell
firebase deploy --only firestore:rules
```

O comando pressupõe a Firebase CLI instalada, uma sessão iniciada e um projeto selecionado, como explicado na Fase 7.

### estrutura dos botões do lado do firebase,

```json
{
  "color": "#4F46E5",
  "icon": "💧",
  "isDefault": false,
  "name": "Água",
  "text": "Água"
}
```

**IDs.** Os botões do utilizador usam o ID automático do Firestore (`addDoc`). Não há contador nem campo `userID`: o dono é dado pelo caminho `users/{uid}/ubuttons`.

**Perfil.** No registo, o formulário pede o nome e grava `users/{uid}` com `{ name }`. Se uma conta antiga entrar sem perfil, a aplicação cria-o com a parte do email antes do `@`.

**Botões pré-definidos** ficam na coleção `buttons` e são criados por ti na consola. Aparecem a todos os utilizadores com sessão iniciada e ninguém os pode criar, editar ou eliminar pela aplicação. No ecrã, o campo `icon` destes botões é mostrado no mesmo sítio que o `emoji` dos botões do utilizador.

**Botões antigos sem `color`.** A aplicação mostra-os com uma borda cinzenta. Ao editar um destes botões, a cor passa a ser gravada (as regras exigem `color` em cada gravação).

As regras verificam que cada utilizador só lê e escreve o seu `users/{uid}` e a sua subcoleção `ubuttons`, que os campos são exatamente os indicados e que os limites estão corretos (`color` no formato `#RRGGBB`).

### Testar a persistência e o isolamento

1. Cria uma conta e cria um botão.
2. Atualiza a página. O botão deve voltar a aparecer.
3. Na consola Firestore, confirma que o documento está em `users/<o teu UID>/ubuttons`.
4. Sai e cria outra conta. Não deverás ver os botões da primeira (só os pré-definidos).
5. Confirma que editar e eliminar só alteram documentos da conta atual.

Para testar as regras sem tocar no projeto real, corre `npm run test:rules` (precisa da Firebase CLI e de Java instalados). O script arranca o emulador do Firestore e verifica os casos permitidos e recusados.

## Fase 3 — Implementar os botões

Cada botão do utilizador tem `name` (rótulo visível), `text` (conteúdo acrescentado à mensagem), `emoji` (pista visual) e `color` (cor do cartão). Os pré-definidos usam `icon` em vez de `emoji`.

Em `src/App.jsx`, o React subscreve duas fontes com `onSnapshot`: a coleção `buttons` (pré-definidos) e a subcoleção `users/{uid}/ubuttons`. Junta as duas listas, primeiro os pré-definidos e depois os do utilizador, cada grupo por ordem alfabética do nome.

O ecrã `src/ButtonForm.jsx` cria ou edita `emoji`, `name`, `text` e `color` (cores pastel do design ou outra à escolha). `saveUserButton` em `src/data.js` chama `addDoc` para um botão novo e `updateDoc` para um existente; `deleteUserButton` usa `deleteDoc`. Os botões do utilizador têm uma roda dentada no canto para os editar; os pré-definidos não têm nenhuma marca e não podem ser editados.

Testa as quatro operações:

1. **Create:** escolhe emoji, cor, nome e texto e guarda; o cartão deve aparecer.
2. **Read:** atualiza a página; o cartão deve continuar na lista.
3. **Update:** edita o texto de um botão e guarda; verifica a alteração.
4. **Delete:** elimina um botão e confirma a ação; verifica que desapareceu.

Se receberes um erro de permissões, confirma primeiro a sessão, o UID, o caminho dos documentos e se as regras foram publicadas. Não desatives as regras para contornar o problema.

## Fase 4 — Ativar a IA (Gemini com Firebase AI Logic)

### Ativar na consola

1. Na [consola Firebase](https://console.firebase.google.com/), abre o projeto e vai a **AI Logic** (menu Build ou Criar).
2. Carrega em **Começar** e escolhe **Gemini Developer API**. O assistente ativa as APIs necessárias e cria a chave do Gemini do lado do Firebase.
4. Recomendado antes de publicar: ativa o **App Check** para que só o teu site use a quota do Gemini (secção seguinte). Sem App Check a app funciona, mas outra pessoa que copie a configuração Firebase pode gastar a quota.

### App Check que usamos (obrigatório desde 2 de novembro de 2026)

O Firebase passou a exigir App Check para usar o AI Logic. Sem ele, o Gemini responde `401 Firebase App Check token is invalid`.


### Custos e limites

Tudo o que o Vozzi usa funciona no plano gratuito **Spark**: Authentication, Firestore, Hosting e Firebase AI Logic com o nível gratuito da Gemini Developer API. Não é preciso cartão. Os limites gratuitos estão na [página de preços Firebase](https://firebase.google.com/pricing) e, para o Gemini, no Google AI Studio.


Executar `npm run dev` é apenas desenvolvimento local, mas a IA já funciona a partir daí, porque o pedido vai diretamente para o Firebase. A publicação torna a aplicação acessível pela Internet;
