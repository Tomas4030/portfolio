import type {Project} from './projects'
export const initial:Project[]=[
  {
    "id": "classic",
    "title": "Classic Barber",
    "category": "Website e reservas",
    "description": "O cliente escolhe o corte, o barbeiro e a hora no telemóvel. A equipa gere os serviços e as marcações numa agenda partilhada.",
    "url": "",
    "demo": 0,
    "photos": [
      {
        "src": "/work/barber.webp",
        "caption": "Página inicial"
      },
      {
        "src": "/work/servicos.webp",
        "caption": "Escolha do serviço"
      },
      {
        "src": "/work/agenda.webp",
        "caption": "Agenda de reservas"
      },
      {
        "src": "/work/gestao.webp",
        "caption": "Painel de gestão"
      }
    ]
  },
  {
    "id": "bisito",
    "title": "Bisito",
    "category": "Fidelização digital",
    "description": "Um programa de fidelização para o comércio local. A equipa regista cada compra no balcão e o cliente acompanha o progresso até à próxima oferta.",
    "url": "",
    "demo": 1,
    "photos": [
      {
        "src": "/work/nico.webp",
        "caption": "Cartão e recompensa"
      },
      {
        "src": "/work/cartao.webp",
        "caption": "Cartão do cliente"
      },
      {
        "src": "/work/balcao.webp",
        "caption": "Registo no balcão"
      },
      {
        "src": "/work/painel.webp",
        "caption": "Painel do negócio"
      }
    ]
  },
  {
    "id": "xatura",
    "title": "Xatura",
    "category": "Finanças pessoais",
    "description": "A Xatura organiza faturas por categoria e período. Quem regista uma compra hoje pode comparar os gastos em alimentação, transportes e lazer no fim do mês.",
    "url": "https://xatura.pt/",
    "demo": 2,
    "photos": [
      {
        "src": "/work/hero.webp",
        "caption": "Visão geral"
      },
      {
        "src": "/work/tudooqueprecisas.webp",
        "caption": "Leitura de faturas"
      },
      {
        "src": "/work/comxatra.webp",
        "caption": "Organização das despesas"
      }
    ]
  }
]
