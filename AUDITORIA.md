# Auditoria completa — Agência Digital Se7e

## O que foi melhorado nesta versão

### Identidade e abertura
- Logo principal substituída por uma versão com transparência ao redor do símbolo.
- Logo da abertura ampliada para até 760 px no desktop, mantendo adaptação para tablet e celular.
- Glow discreto aplicado atrás da logo sem criar caixa ou fundo na própria imagem.
- Favicon separado e leve para evitar carregar a imagem grande apenas para a aba do navegador.

### Conversão e clareza
- Incluída uma seção de dúvidas frequentes antes do contato para reduzir objeções comuns.
- Adicionado CTA persistente “Iniciar projeto” durante a navegação longa.
- O CTA persistente some automaticamente quando a seção de contato já está visível.
- Cards de serviço receberam feedback visual sem fingirem ser links para páginas inexistentes.
- Portfólio continua identificado como conceitual e fictício, evitando transformar métricas de demonstração em alegações reais.

### Navegação e experiência
- Menu ganhou indicação visual da seção atual.
- Menu mobile mantém o foco dentro da navegação enquanto está aberto.
- Menu fecha por Escape, por seleção de link e ao voltar para largura desktop.
- Navegação interna usa margens de rolagem para não esconder títulos atrás do cabeçalho fixo.
- Em celulares estreitos, os CTAs principais deixam de ficar espremidos lado a lado.
- A seção sticky do número 7 foi encurtada no mobile para reduzir rolagem excessiva.

### Acessibilidade
- Mantido o link “Pular para o conteúdo”.
- Estados `focus-visible` preservados e ampliados em componentes novos.
- FAQ usa elementos nativos `details` e `summary`.
- `prefers-reduced-motion` continua respeitado.
- Caso JavaScript esteja desativado, o preloader é removido e o conteúdo não fica invisível.

### Desempenho
- Logo principal entregue em WebP com transparência e servida localmente a partir de `public/images`.
- Favicon separado e reduzido.
- Fotografias do portfólio foram trazidas para o projeto e convertidas para WebP.
- Foram criadas versões menores das fotografias para mobile, reduzindo transferência de dados.
- A CSP de imagens agora permite apenas arquivos locais (`self`) e `data:`.
- Parallax deixa de executar em telas pequenas.
- Seções longas elegíveis usam `content-visibility: auto` para adiar renderização fora da tela.
- Vercel mantém cache para `/assets` e cache de 1 ano para `/public/images`.
- Projeto permanece sem framework de runtime e sem biblioteca de animação obrigatória.

### Segurança
- Mantidos CSP, Referrer-Policy, Permissions-Policy, COOP e `nosniff`.
- Adicionado `X-Frame-Options: DENY` como proteção legada adicional contra incorporação em frames.
- Apache passa a ocultar assinatura do servidor quando permitido.

### SEO e compartilhamento
- Mantidos título, descrição, robots, Open Graph e Twitter Card.
- Adicionado `og:site_name`.
- Imagem social agora referencia a logo transparente.
- Favicon otimizado separado da imagem social.

## Pontos que ainda dependem de dados reais

1. **WhatsApp:** o número `5500000000000` é fictício e precisa ser substituído antes da publicação.
2. **Instagram:** confirme se `@agenciadigitalse7e` é o perfil oficial.
3. **Domínio definitivo:** quando existir, configure a URL canônica e uma URL absoluta para `og:image`.
4. **Portfólio real:** os cards atuais são conceitos. Quando houver clientes reais e autorização, substitua-os por casos reais com resultados comprováveis.
5. **Formulário próprio:** hoje a conversão principal ocorre pelo WhatsApp. Se a agência quiser capturar leads dentro do site, será necessário backend ou serviço de formulários, além de política de privacidade adequada.

## Validações executadas

- JavaScript validado com `node --check`.
- IDs HTML verificados sem duplicatas.
- Links internos verificados sem destinos ausentes.
- Arquivos de logo transparente verificados com canal alpha.
- Referências de imagem externas removidas do HTML/CSS.
- Arquivos citados pelo HTML/CSS verificados dentro do projeto.
- `vercel.json` validado como JSON.
- Estrutura do HTML processada por parser para detectar problemas básicos de marcação.

## Resultado

A versão atual ficou mais forte em apresentação, navegação, acessibilidade, conversão, segurança e desempenho sem depender de números fictícios de clientes ou de resultados comerciais não comprovados.
