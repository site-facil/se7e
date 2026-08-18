# Agência Digital Se7e — Site Premium

Site institucional estático da Agência Digital Se7e, construído com HTML, CSS e JavaScript puro, sem framework de execução.

## Logo

A versão usada no site está sem o fundo quadrado e preserva a transparência ao redor do símbolo:

Todas as imagens do site ficam em `public/images`:

- `public/images/logo-se7e.webp` — uso principal no site.
- `public/images/logo-se7e.png` — fallback/compartilhamento social.
- `public/images/favicon-se7e.png` — ícone da aba do navegador.
- `public/images/portfolio-01.webp` e `portfolio-03.webp` — fundos locais do portfólio.
- versões `*-mobile.webp` — arquivos menores para telas estreitas.

A abertura usa a logo em tamanho ampliado e responsivo. Cabeçalho e rodapé usam a mesma versão transparente.

## WhatsApp

No `index.html`, procure por:

`https://wa.me/5500000000000`

Troque pelo número oficial no formato internacional, apenas com números. Exemplo para o Brasil: `55DDDNUMERO`.

## Identidade visual

Os principais tokens de cor ficam no início de `styles.css`:

- `--brand-primary`
- `--brand-secondary`
- `--brand-accent`
- `--brand-dark`
- `--brand-light`
- `--background`
- `--foreground`
- `--muted`

## Portfólio

Os três projetos exibidos são conceitos visuais fictícios criados para demonstrar direção de arte e capacidade técnica. Eles não são apresentados como clientes reais.

As composições visuais usam somente arquivos locais em `public/images`, sem dependência de URLs externas para imagens. Há versões WebP específicas para desktop e mobile.

## Publicação na Vercel

1. Crie um novo projeto.
2. Importe esta pasta ou o repositório.
3. Em Framework Preset, escolha `Other`.
4. Deixe o comando de build vazio.
5. Use `.` como diretório de saída.
6. Publique.

O `vercel.json` contém headers de segurança e cache longo para `public/images`, adequado a arquivos estáticos versionados no projeto.

## Publicação na Hostinger

1. Abra o gerenciador de arquivos.
2. Entre em `public_html`.
3. Envie o conteúdo desta pasta.
4. Confirme que `index.html` está diretamente dentro de `public_html`.

O `.htaccess` contém compressão, cache e headers de segurança compatíveis com Apache quando esses módulos estão disponíveis.

## Tecnologia usada

- HTML5 semântico
- CSS3
- JavaScript puro
- IntersectionObserver
- requestAnimationFrame
- CSS clip-path
- Variáveis CSS
- `prefers-reduced-motion`

## Recursos de experiência

- Preloader cinematográfico com logo transparente ampliada
- Animação de entrada no hero
- Parallax otimizado para telas maiores
- Seção sticky do número 7
- Barra de progresso de rolagem
- Navegação mobile com controle de foco e tecla Escape
- Destaque da seção atual no menu
- FAQ nativo com `details/summary`
- CTA persistente que desaparece ao chegar na área de contato
- Estados de foco visíveis e link “Pular para o conteúdo”
- Fallback para usuários sem JavaScript

## Antes de publicar

Troque o número fictício do WhatsApp, confirme o perfil oficial do Instagram e, quando o domínio definitivo estiver definido, configure uma URL absoluta para a imagem de compartilhamento social.
