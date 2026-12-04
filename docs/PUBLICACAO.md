# Preparação para publicação

O site continua estático: `index.html`, `style.css`, `script.js` e `assets/`.
Nenhuma publicação automática foi configurada.

## Endereço do GitHub Pages

Repositório: https://github.com/joaowick/joaowick.github.io

Endereço público: https://joaowick.github.io/

O endereço já foi configurado no `index.html`. Para reaplicar:

```powershell
node scripts/configure-public-url.mjs "https://joaowick.github.io/"
```

O comando atualiza canonical, `og:url`, os endereços absolutos da imagem social e a URL do perfil Schema.org. Pode ser executado novamente se o domínio mudar.

O compartilhamento em redes sociais deve ser validado após a publicação.

## Publicar no repositório existente

1. No repositório, use **Add file → Upload files** para enviar `index.html`, `style.css`, `script.js` e a pasta `assets/` completa, mantendo o HTML na raiz. Confira os arquivos existentes antes de substituir conteúdo.
2. Em **Settings → Pages → Build and deployment**, selecione **Deploy from a branch**.
3. Selecione a branch que recebeu os arquivos (normalmente `main`), a pasta **/ (root)** e clique em **Save**.
4. Acompanhe a execução na aba **Actions** e abra https://joaowick.github.io/ após a conclusão.

As próximas alterações enviadas à branch selecionada serão publicadas automaticamente. Esta pasta local ainda não está vinculada ao repositório Git; a configuração remota do Pages não foi verificada.

Inclua `assets/social-card.png` na publicação. A imagem tem 1200 × 630 pixels; `assets/social-card.svg` é sua fonte editável.

Inclua também `assets/fonts/`, com as fontes locais e suas licenças. A página não depende de requisições ao Google Fonts.

Publique somente os arquivos públicos do site. `analise.md`, `onboarding.md`, `mensagem.txt` e o currículo antigo não são necessários para a hospedagem.

## Manutenção do conteúdo

- Porto: atualizar a descrição de integração ao time quando existirem entregas concretas; manter as datas de maio e setembro de 2026.
- Projetos: registrar contexto, contribuição e resultado verificável. Incluir métricas somente quando confirmadas e divulgáveis.
- IA: acrescentar práticas específicas apenas quando corresponderem ao uso real.
- Currículos por vaga: usar o site como base, selecionando experiências pertinentes.

## Métricas de acesso (GoatCounter)

Painel: https://joao.goatcounter.com

O script está no fim do `index.html`. Não usa cookies nem exige banner de consentimento. Mostra visitas, país, origem, dispositivo e navegador. Bloqueadores de anúncio impedem parte da contagem, então os números são uma estimativa mínima.

Eventos registrados em `script.js`: `clique-email` e `clique-linkedin`.

Para saber de onde veio cada visita, use `?ref=` nos links enviados:

- `https://joaowick.github.io/?ref=empresa-recrutador`
- `https://joaowick.github.io/?ref=linkedin-post`

O painel mostra o valor de `ref` na lista de origens. Use um identificador por mensagem ou candidatura.
