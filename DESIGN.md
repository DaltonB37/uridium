# Design · Uridium (versão nova, nova.html)

Direção escolhida pelo dono em 02/12/2026: padrão de agência bem executado, com stripe.com e framer.com como régua de acabamento. A logo do cristal não muda (`../marca/MARCA.md`).

## Cores
| Papel | Hex |
|---|---|
| Fundo (tinta) | `#0B0A10` |
| Superfície | `#14121C` / destaque `#1B1826` |
| Linha | `#272433` |
| Texto | `#F4F2F8` |
| Texto secundário | `#A9A4B6` |
| Conversa (só botão de WhatsApp) | `#25D366` com texto `#04210F` |
| Momento de cor | malha desfocada roxo `#8B5CF6`, magenta `#D946EF` e âmbar `#F59E0B`, só atrás do celular do hero e na borda do plano em destaque |

## Tipografia
- Títulos: **Bricolage Grotesque** 650 a 750, espaçamento -0,022em a -0,03em.
- Texto: **Onest** 400 a 600, 17px, linhas de até 70 caracteres.
- Números de preço com algarismos tabulares.

## Componentes
- Um par de botões: verde (WhatsApp) e contorno. Pílula, 52px de altura (44px nos menores).
- Superfícies com borda de 1px e raio de 24 a 28px; nada de cartão dentro de cartão.
- Listas de preço como tabela com linhas, não como cartões.
- O celular do hero roda a demo de verdade (`public/demos/<pasta>/index.html`) e troca de ramo com uma cortina na cor do ramo.

## Movimento
- Uma entrada orquestrada no hero (desfoque e subida) e a malha de cor respirando devagar.
- Hover: botões sobem 1px, cartões de projeto 2px e a tela do projeto dá zoom de 2%.
- Com "reduzir movimento" ligado, tudo fica parado.
