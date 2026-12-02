# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Donos de pequenos negócios locais da Grande Vitória (ES): Vila Velha, Vitória, Serra e Cariacica. Barbearias e salões, lanchonetes e restaurantes, distribuidoras e delivery, lojas de roupas, clínicas de estética, revendas de carros, lojas de bikes e estúdios de tatuagem. Chegam pelo Google, Instagram ou indicação, quase sempre no celular, entre um atendimento e outro. O trabalho deles: ser achado no Google e receber pedidos e agendamentos direto no WhatsApp, sem pagar comissão de aplicativo nem mensalidade obrigatória. Atendimento em todo o Brasil pelo WhatsApp, mas o foco é local (confirmado pelo dono em 02/12/2026).

## Product Purpose
A Uridium cria sites, cardápios digitais e apps de pedidos que levam o cliente final direto para o WhatsApp do negócio, com a mensagem pronta. O site da agência existe para o dono de negócio testar uma demo de verdade do ramo dele, entender o preço e chamar no WhatsApp. Sucesso = conversa iniciada no WhatsApp da agência.

## Positioning
Pagamento único (sem mensalidade obrigatória; manutenção opcional de R$ 59/mês), o site é do cliente (recebe todos os arquivos), 50% para começar e 50% na entrega, e projetos prontos por ramo com demos funcionais que a pessoa testa no próprio celular antes de comprar. Concorrentes do tipo sistema de restaurante cobram mensalidade e só atendem comida.

## Operating Context
Venda e atendimento 100% pelo WhatsApp (27) 99274-8728, atendido por um bot com botões e pelo dono num painel. Cada botão do site abre o WhatsApp com uma mensagem pronta que diz de onde a pessoa veio. Documentos (orçamento, proposta, contrato, recibo) gerados em PDF.

## Capabilities and Constraints
- React + Vite + Tailwind v4, publicado no GitHub Pages (uridium.com.br) com `base: './'` (caminhos relativos).
- Preços, planos, projetos prontos, pacotes e serviços vêm de `src/config.js`: nunca escrever preço à mão no componente.
- 8 demos funcionais em HTML puro em `public/demos/<pasta>/`, com telas de celular em `public/telas/<pasta>.jpeg`.
- 12 páginas de SEO por serviço e cidade geradas por `scripts/gerar-paginas.mjs`; o `index.html` tem conteúdo estático de SEO e meta tags de verificação (Google e Bing) que não podem sair.
- Indefinido: garantia de devolução da entrada (não prometer).

## Brand Commitments
- Nome e logo: logotipo "Uridium" desenhado (não é fonte) com cristal facetado nos pingos dos "i" e símbolo de cristal em gradiente roxo → magenta (`../marca/`, `public/simbolo.svg`). A logo não muda e segue `../marca/MARCA.md`.
- O dono liberou mudar todo o resto do visual (cores, fontes, estilo) na versão melhorada (02/12/2026).
- Voz: português do Brasil, direta, sem jargão, como um conhecido explicando no balcão.
- Verde do WhatsApp (#25D366) reservado para os botões de conversão.
- Visual escolhido pelo dono em 02/12/2026: o padrão de agência/SaaS bem executado (não os mundos alternativos). Régua de acabamento: stripe.com e framer.com.

## Evidence on Hand
- 8 demos funcionais e prints de celular de cada uma.
- Vídeo de apresentação (`public/` / YouTube @agenciauridium).
- Perfil no Google Empresas em verificação; sem avaliações ainda.
- **Não existem** depoimentos, clientes atendidos, números de resultado ou logos de clientes. Nunca inventar.

## Product Principles
1. Mostrar o produto funcionando (a demo no celular) vale mais que qualquer promessa.
2. Preço claro na página: o dono de negócio decide pelo valor e pelo prazo.
3. Todo caminho termina no WhatsApp com mensagem pronta.
4. Só dados reais: sem números, depoimentos ou garantias inventados.

## Accessibility & Inclusion
Público majoritariamente no celular, muitas vezes com conexão fraca e pouca familiaridade com tecnologia: texto grande e legível, contraste alto, toque fácil, página leve.
