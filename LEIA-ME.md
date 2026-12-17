# Meus gastos — como colocar no ar e instalar no celular

O app funciona sozinho, sem Claude. Ele fica hospedado de graça no GitHub Pages, instala na tela inicial do celular e funciona até sem internet. Os gastos ficam guardados no próprio celular e, se você quiser, também numa Planilha Google do seu Gmail.

## 1. Colocar no ar (GitHub Pages) — uns 5 minutos

1. Crie uma conta grátis em https://github.com (pode ser com o seu Gmail pessoal).
2. Clique em **New repository**. Em *Repository name* coloque `meus-gastos`, deixe **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file** e arraste estes arquivos:
   `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`.
   Clique em **Commit changes**.
4. Vá em **Settings > Pages**. Em *Branch*, escolha **main** e a pasta **/ (root)** e clique em **Save**.
5. Espere 1 ou 2 minutos. O link do app vai ser:
   `https://SEU-USUARIO.github.io/meus-gastos/`

O repositório público mostra só o código do app. Seus gastos **não** vão para o GitHub: eles ficam no celular (e na sua planilha, se você conectar).

## 2. Instalar no celular

- **Android (Chrome):** abra o link, toque nos três pontinhos e depois em **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone (Safari):** abra o link, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

Depois disso, ele abre como um app, em tela cheia e com ícone próprio.

## 3. (Opcional) Salvar tudo numa Planilha Google

Assim você tem backup automático e consegue ver os gastos no computador.

1. No Google Drive do seu Gmail pessoal, crie uma planilha nova (por exemplo, "Meus gastos").
2. Dentro dela, vá em **Extensões > Apps Script**.
3. Apague o que estiver lá e cole todo o conteúdo do arquivo `Codigo-planilha.gs`.
4. Na linha `const CHAVE = 'troque-esta-chave';`, troque o texto por uma senha só sua (letras e números). Salve.
5. Clique em **Implantar > Nova implantação**. Na engrenagem, escolha **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
   Clique em **Implantar** e autorize com a sua conta (o Google avisa que o app não foi verificado: clique em *Avançado > Acessar*, porque o script é seu).
6. Copie o **URL do app da Web** (termina em `/exec`).
7. No app, abra a aba **Planilha**, cole o link e a chave e toque em **Salvar e conectar**.

A partir daí, cada lançamento, edição ou exclusão atualiza a planilha sozinho. Num celular novo, é só instalar o app, conectar a mesma planilha e tocar em **Trazer da planilha**.

Por segurança: o link do script só funciona com a chave certa, então não compartilhe os dois juntos.

## Trazer os gastos que você já lançou na versão do Claude

Na versão do Claude, vá em **Planilha > Baixar planilha completa**. Depois, no app novo, use **Planilha > Importar planilha** e escolha o arquivo baixado.

## Atualizar o app no futuro

Se eu te mandar uma versão nova do `index.html`, é só enviar de novo pelo GitHub (**Add file > Upload files**), substituindo o antigo. Os seus dados no celular continuam.
