// Textos usados no site (comparativo e dúvidas). Preços vêm de config.js.
import { MANUTENCAO } from './config'

export const COMPARA = [
  {
    nome: 'Agência tradicional',
    preco: 'R$ 2.500 ou mais',
    linhas: [
      ['Prazo de 30 a 60 dias', false],
      ['Várias reuniões e intermediários', false],
      ['Site completo e personalizado', true],
    ],
  },
  {
    nome: 'Construtor "faça você mesmo"',
    preco: 'R$ 40 a R$ 100 por mês',
    linhas: [
      ['Mensalidade para sempre', false],
      ['Você monta tudo sozinho', false],
      ['Se parar de pagar, o site sai do ar', false],
    ],
  },
]

export const DUVIDAS = [
  ['Preciso pagar mensalidade?', `Não. O site tem pagamento único. A manutenção de R$ ${MANUTENCAO}/mês é opcional, para quem quer que a gente cuide das alterações e da hospedagem.`],
  ['Em quanto tempo o site fica pronto?', 'De 5 a 10 dias úteis, conforme o plano. O prazo começa a contar quando recebemos a entrada e as informações do seu negócio (textos, fotos e logo, se tiver).'],
  ['E se eu não tiver fotos ou logo?', 'Sem problema. Usamos imagens de bancos gratuitos e de qualidade, e o plano Presença Completa inclui um logo simples para o seu negócio.'],
  ['Preciso ter domínio (.com.br)?', 'Não para começar: o site pode ir ao ar num endereço gratuito. Quando quiser, você registra o seu domínio (custa cerca de R$ 40 por ano no Registro.br) e nós conectamos.'],
  ['O site é meu mesmo?', 'Sim. Você recebe todos os arquivos. Se um dia quiser trocar de hospedagem ou de profissional, leva tudo com você.'],
  ['Posso pedir alterações depois de pronto?', 'Sim. As rodadas de ajuste do plano valem até a aprovação. Depois disso, alterações entram na manutenção mensal ou são orçadas à parte.'],
  ['Como meus clientes pagam pelo site?', 'Configuramos Pix e link de pagamento (cartão e parcelado) numa empresa de pagamentos como Mercado Pago, InfinitePay ou PagBank, em conta no seu nome. O dinheiro cai direto na sua conta, nunca passa pela Uridium. As taxas são da empresa escolhida e variam: o Pix costuma ser grátis ou abaixo de 1%, e o cartão fica em geral entre 3% e 5%, mais caro quando parcelado. Antes de configurar, comparamos as taxas com você.'],
  ['Vocês atendem fora do Espírito Santo?', 'Sim. Todo o atendimento é pelo WhatsApp, então atendemos negócios de qualquer cidade do Brasil.'],
]
