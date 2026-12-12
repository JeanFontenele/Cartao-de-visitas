# Cartão Digital — Jean Fontenele

Cartão profissional responsivo feito com HTML, CSS e JavaScript puro, preparado para publicação no GitHub Pages.

## 1. Personalização

### WhatsApp
Abra `js/script.js` e altere:

```js
whatsappNumber: "5500000000000"
```

Use o formato internacional com código do país, DDD e número, somente dígitos. Exemplo fictício: `5521999999999`.

### Portfólio e redes sociais
No `index.html`, procure pelos links com estes IDs:
- `portfolio-link`
- `github-link`
- `linkedin-link`
- `instagram-link`

Troque os endereços pelos seus links corretos. O link de portfólio está inicialmente apontando para o GitHub, até que você informe o endereço do seu site/portfólio.

### Imagem de prévia do WhatsApp
O HTML aponta para `assets/images/og-card.png`. Adicione nesse local uma imagem PNG de apresentação (recomendado: 1200 × 630 px). A imagem precisa estar publicada e acessível por HTTPS para que plataformas de compartilhamento consigam buscá-la.

## 2. Publicar no GitHub Pages

1. Crie um repositório público chamado `cartao-digital`.
2. Envie todos os arquivos e pastas deste projeto para a raiz do repositório.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`.
6. Clique em **Save** e aguarde a publicação.
7. O endereço normalmente será `https://SEU-USUARIO.github.io/cartao-digital/`.

## 3. Observações

- O projeto é estático: não precisa de servidor, banco de dados ou processo de build.
- O botão de compartilhamento usa a API nativa do dispositivo quando disponível; caso contrário, tenta copiar o link.
- Para a prévia do WhatsApp, configure uma imagem OG real e teste o link depois da publicação. Serviços de mensagens podem manter prévias em cache.
- Não coloque senhas, tokens ou chaves privadas neste repositório.
