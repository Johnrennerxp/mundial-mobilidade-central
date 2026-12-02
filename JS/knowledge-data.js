/**
 * Base Comercial Oficial — Mundial Mobilidade Elétrica
 * Processo Comercial, Scripts (máx. 2 linhas), Quebra de Objeções,
 * Cadência de Follow-up, Simulador InfiniteTap e Logística PA/AM.
 */

window.MUNDIAL_DATA = {
  // Taxas InfiniteTap - Plano 1 Dia Útil (validadas nas simulações reais da operação)
  infiniteTapRates: {
    1: 3.15,
    2: 5.39,
    3: 6.12,
    4: 6.85,
    5: 7.57,
    6: 8.28,
    7: 8.99,
    8: 9.69,
    9: 10.38,
    10: 11.06,
    11: 11.74,
    12: 12.40
  },

  // =========================================================
  // 1. PROCESSO COMERCIAL (PASSO A PASSO PADRÃO MUNDIAL)
  // =========================================================
  commercialProcess: [
    {
      step: '01',
      title: 'Recepção e Atribuição no CRM',
      goal: 'Assumir o lead em segundos e garantir vínculo da comissão.',
      actions: [
        'Clicar imediatamente em "Assumir" antes de enviar qualquer mensagem.',
        'Selecionar o Negócio/Loja correta no Card do Lead (Motos Belém, Scooters Manaus, Motos STM ou Motos ITB) para liberar catálogo e endereço.',
        'Confirmar se o cliente está nos estados atendidos (Pará ou Amazonas); fora dessa área, desqualificar de forma educada.'
      ],
      rule: 'Nunca responda um atendimento sem clicar em "Assumir" primeiro.'
    },
    {
      step: '02',
      title: 'Primeira Mensagem e Descoberta de Uso',
      goal: 'Enviar catálogo/áudio e descobrir o motivo real da compra.',
      actions: [
        'Enviar Catálogo da cidade + Áudio explicativo de 1 min pelo atalho de 1 clique no CRM.',
        'Enviar abertura curta (máximo 2 linhas) perguntando para qual finalidade seria a scooter: trabalho, faculdade, passeio ou presente.',
        'Adaptar a argumentação ao perfil identificado (praticidade/baú vs. economia de combustível/IPVA vs. surpresa de presente).'
      ],
      rule: 'Mensagens curtas de no máximo 2 linhas, sempre terminando com uma pergunta.'
    },
    {
      step: '03',
      title: 'Qualificação e Simulação',
      goal: 'Validar orçamento, forma de pagamento e conduzir para ligação.',
      actions: [
        'Esclarecer que trabalhamos com pagamento à vista (PIX/dinheiro) ou cartão de crédito em até 12x (com ou sem entrada).',
        'Não trabalhamos com boleto, carnê ou financiamento — se o cliente insistir sem alternativa, encerrar e desqualificar rapidamente.',
        'Quando o cliente perguntar parcela, entrada ou prazo de entrega: parar de digitar e fazer uma ligação rápida de 2 minutos.'
      ],
      rule: 'Perguntou parcela ou entrega = ligação ativa. Sempre informar que o parcelamento é no cartão de crédito.'
    },
    {
      step: '04',
      title: 'Fechamento: Delivery (Prioridade) ou Loja Parceira',
      goal: 'Reduzir atrito e converter com segurança.',
      actions: [
        'Priorizar Delivery em domicílio com pagamento na entrega (COD) nas regiões de entrega direta — maior taxa de fechamento.',
        'Para interior atendido (barco/transportadora), alinhar pagamento antecipado e frete por conta do cliente.',
        'Oferecer visita em loja parceira somente se o cliente fizer questão de test-drive, sempre fechando data e turno (Escolha Dupla: manhã ou tarde).'
      ],
      rule: 'Desconto máximo autorizado à vista: R$ 100,00 (apenas para fechamento imediato; nunca oferecer de início).'
    },
    {
      step: '05',
      title: 'Formalização, Recibo e Pós-Venda',
      goal: 'Garantir entrega sem falhas, nota fiscal e registro de comissão.',
      actions: [
        'Coletar dados completos de entrega: Nome, E-mail, Telefone, Endereço com ponto de referência, Localização (pin) e forma de pagamento.',
        'Gerar o recibo no CRM, enviar no grupo operacional e acompanhar até a confirmação do pagamento.',
        'Com pagamento confirmado, mover o card para "Venda Realizada" (comissão média R$ 76 a R$ 161+). Para Nota Fiscal (enviada por e-mail), coletar Nome, CPF, RG e Endereço.'
      ],
      rule: 'Rotina da equipe: Daily às 08h00 e Checkpoint às 17h30 (Horário de Brasília).'
    }
  ],

  // =========================================================
  // 2. SISTEMA DE SCRIPTS (TODOS ESTRITAMENTE <= 2 LINHAS)
  // =========================================================
  scriptLibrary: [
    // PRIMEIRA MENSAGEM & DESCOBERTA DE USO
    {
      id: 'sc-init-uso',
      group: 'Primeira Mensagem',
      tag: 'Padrão',
      title: 'Abertura com Descoberta de Uso (Trabalho, Faculdade, Passeio ou Presente)',
      guidance: 'Dispare antes o Catálogo da cidade + Áudio de 1 min no CRM. Envie esta mensagem logo em seguida para abrir diálogo.',
      text: 'Olá, [Nome]! Enviei o catálogo de [Cidade] e um áudio rápido explicando como funciona.\nVocê está buscando a scooter para trabalho, faculdade, passear no dia a dia ou seria para presente?'
    },
    {
      id: 'sc-init-preco',
      group: 'Primeira Mensagem',
      tag: 'Direta',
      title: 'Abertura Direta com Valor Inicial + Uso',
      guidance: 'Ideal quando o lead chega perguntando diretamente o preço. Responda o valor inicial e já conduza para o uso.',
      text: 'Olá, [Nome]! Em [Cidade] nossos modelos partem de [Valor] à pronta entrega, sem CNH e sem placa.\nSeria para ir ao trabalho/faculdade, passear ou presentear alguém?'
    },
    {
      id: 'sc-init-consultiva',
      group: 'Primeira Mensagem',
      tag: 'Consultiva',
      title: 'Abertura Consultiva por Preferência de Modelo',
      guidance: 'Use quando o cliente veio de um anúncio de carrossel ou perguntou "quais modelos vocês têm?".',
      text: 'Olá, [Nome]! Vi seu interesse nas scooters elétricas da Mundial em [Cidade].\nVocê busca para rotina diária (trabalho/faculdade), passeio ou presente?'
    },

    // QUALIFICAÇÃO POR FINALIDADE DE USO
    {
      id: 'sc-uso-faculdade',
      group: 'Qualificação por Uso',
      tag: 'Faculdade / Estudos',
      title: 'Resposta quando o uso é Faculdade ou Estudos',
      guidance: 'Destaque praticidade, zero CNH, cesta/baú para mochila e economia frente a aplicativo/ônibus.',
      text: 'Para faculdade ela é perfeita, [Nome]: não precisa de CNH, tem baú para mochila e custa menos de R$ 1,50 por carga.\nQuantos quilômetros dá da sua casa até a faculdade mais ou menos?'
    },
    {
      id: 'sc-uso-trabalho',
      group: 'Qualificação por Uso',
      tag: 'Trabalho / Dia a dia',
      title: 'Resposta quando o uso é Trabalho / Economia Diária',
      guidance: 'Conecte imediatamente com eliminação de gasolina, manutenção, óleo e IPVA.',
      text: 'Para o trabalho você elimina gasolina, troca de óleo e IPVA — a economia mensal já paga a parcela da [Modelo].\nVocê costuma rodar quantos km por dia no seu trajeto?'
    },
    {
      id: 'sc-uso-passeio',
      group: 'Qualificação por Uso',
      tag: 'Passeio / Lazer',
      title: 'Resposta quando o uso é Passear / Mobilidade Leve',
      guidance: 'Reforce leveza (~50 kg), condução silenciosa, zero burocracia e autonomia média de 40 km.',
      text: 'Para passear no dia a dia ela é super leve, silenciosa, faz cerca de 40 km por carga e dispensa CNH e emplacamento.\nQual cor da [Modelo] mais combinaria com você?'
    },
    {
      id: 'sc-uso-presente',
      group: 'Qualificação por Uso',
      tag: 'Presente',
      title: 'Resposta quando o cliente diz que seria Presente',
      guidance: 'Descubra para quem é e a data para gerar compromisso com entrega montada e pronta.',
      text: 'Que ótimo presente, [Nome]! Entregamos a [Modelo] já montada em [Cidade], pronta para surpreender e rodar sem CNH.\nSeria para qual data especial e qual cor a pessoa mais gosta?'
    },

    // CONDUÇÃO, FECHAMENTO & PÓS-VENDA
    {
      id: 'sc-transicao-ligar',
      group: 'Condução & Fechamento',
      tag: 'Ligação Ativa',
      title: 'Ponte para Ligação Rápida (Lead Quente / SQL)',
      guidance: 'Regra comercial: assim que o cliente perguntar parcela, entrada ou prazo de entrega, pare de digitar e ligue.',
      text: 'Perfeito, [Nome]! Temos a [Modelo] em [Cidade] por [Valor] à vista ou em até 12x no cartão.\nPosso te dar uma ligação rápida de 2 minutos para alinharmos a entrega?'
    },
    {
      id: 'sc-fechamento-cod',
      group: 'Condução & Fechamento',
      tag: 'Prioridade (COD)',
      title: 'Fechamento Delivery (Pagamento na Entrega)',
      guidance: 'Use apenas nas cidades com entrega direta gratuita (ver aba Simulador & Entrega).',
      text: 'Consigo colocar sua [Modelo] na rota de [Cidade] sem taxa e você só paga na hora que receber montada.\nQual seu endereço completo com ponto de referência?'
    },
    {
      id: 'sc-coleta-dados',
      group: 'Condução & Fechamento',
      tag: 'Recibo / Logística',
      title: 'Coleta de Dados para Pedido e Recibo',
      guidance: 'Após receber os dados + localização (pin), gere o recibo no CRM e envie no grupo operacional.',
      text: 'Para emitir seu recibo e reservar a [Modelo], me envie Nome completo, E-mail e Telefone.\nMande também endereço + localização (pin) e se o pagamento será via PIX ou Cartão.'
    },
    {
      id: 'sc-fechamento-interior',
      group: 'Condução & Fechamento',
      tag: 'Interior / Barco',
      title: 'Fechamento para Interior (Barco / Transportadora)',
      guidance: 'Obrigatório para Barcarena, Bragança, Salinópolis, Paragominas, Tabatinga, Manicoré e Oriximiná.',
      text: 'Enviamos a [Modelo] para [Cidade] via barco/transportadora com pagamento antecipado e frete por conta do cliente.\nQual cor você prefere reservar para organizarmos o embarque?'
    },
    {
      id: 'sc-visita-convite',
      group: 'Condução & Fechamento',
      tag: 'Loja Parceira',
      title: 'Agendamento de Test-Drive (Escolha Dupla)',
      guidance: 'Nunca deixe a agenda aberta. Sempre ofereça duas opções fechadas (manhã ou tarde).',
      text: 'Nossa loja parceira em [Cidade] fica na [Endereço], onde você pode conhecer e testar sem compromisso.\nVocê prefere vir amanhã pela manhã (8h–12h) ou à tarde (14h–17h30)?'
    },
    {
      id: 'sc-visita-confirmacao',
      group: 'Condução & Fechamento',
      tag: 'Confirmação',
      title: 'Confirmação de Visita Agendada',
      guidance: 'Registre data e turno na aba Agendamentos do CRM e informe no grupo para a equipe preparar o modelo.',
      text: 'Combinado, [Nome]! Deixei a [Modelo] separada para seu atendimento reservado em [Cidade].\nNo dia pela manhã enviamos uma confirmação automática do horário, combinado?'
    },
    {
      id: 'sc-posvenda-nf',
      group: 'Condução & Fechamento',
      tag: 'Nota Fiscal',
      title: 'Coleta de Dados para Emissão de Nota Fiscal',
      guidance: 'A Nota Fiscal é enviada diretamente para o e-mail informado pelo cliente.',
      text: 'Para emitirmos sua Nota Fiscal (enviada no seu e-mail), me informe Nome completo, CPF e RG.\nConfirme também o endereço completo com CEP, por gentileza.'
    }
  ],

  // =========================================================
  // 3. CADÊNCIA DE FOLLOW-UP (7 DIAS — ESTRITAMENTE <= 2 LINHAS)
  // =========================================================
  followUp7Days: [
    {
      day: 'Dia 1',
      timing: 'Mesmo dia (2h a 4h depois)',
      scenario: 'Visualizou ou não respondeu',
      guidance: 'Verifique no CRM se o lead visualizou o catálogo ou a simulação enviada antes de mandar o toque.',
      message: 'Oi, [Nome], tudo bem? Conseguiu ver o catálogo e a simulação da [Modelo] que enviei agora há pouco?\nFicou alguma dúvida que eu possa esclarecer?'
    },
    {
      day: 'Dia 2',
      timing: '+24 horas',
      scenario: 'Silêncio no dia seguinte',
      guidance: 'Separe no Instagram da loja o link de um vídeo mostrando a scooter em movimento/detalhes para enviar junto.',
      message: 'Olá, [Nome]! Separei um vídeo rápido da [Modelo] na prática mostrando farol de LED, painel digital e baú.\nQual cor chamou mais sua atenção?'
    },
    {
      day: 'Dia 3',
      timing: '+48 horas',
      scenario: 'Sem retorno após o vídeo',
      guidance: 'Separe no Instagram um vídeo de entrega real ou depoimento de cliente da região (prova social).',
      message: 'Oi, [Nome]! Olha essa entrega realizada recentemente aqui na região — clientes já economizando no dia a dia.\nEm [Cidade] temos suporte local completo; o que achou desse modelo?'
    },
    {
      day: 'Dia 4',
      timing: '4º dia',
      scenario: 'Possível objeção financeira',
      guidance: 'Revise a simulação anterior na aba Simulador & Entrega para oferecer uma opção com entrada mais leve.',
      message: 'Oi, [Nome]! Colocando na ponta do lápis o gasto mensal com gasolina ou Uber, a economia já cobre a parcela da [Modelo].\nQuer que eu simule com uma entrada para ajustar ao seu orçamento?'
    },
    {
      day: 'Dia 5',
      timing: '5º dia',
      scenario: 'Lead esfriando',
      guidance: 'Separe no Instagram um vídeo curto de benefício prático (recarga na tomada comum ou isenção de CNH/IPVA).',
      message: 'Olá, [Nome]! Separei um vídeo curto mostrando como é simples carregar na tomada comum (menos de R$ 1,50 e sem CNH).\nFica mais prático receber montada em casa ou conhecer a loja em [Cidade]?'
    },
    {
      day: 'Dia 6',
      timing: '6º dia',
      scenario: 'Gatilho de disponibilidade real',
      guidance: 'Confirme a disponibilidade do modelo e a rota de entrega para a cidade antes de enviar.',
      message: 'Oi, [Nome]! Estamos com poucas unidades da [Modelo] a pronta entrega para a rota de [Cidade] esta semana.\nAinda tem interesse em reservar sua cor preferida?'
    },
    {
      day: 'Dia 7',
      timing: '7º dia (Encerramento)',
      scenario: 'Último contato elegante',
      guidance: 'Se não houver resposta após este contato, finalize o card no CRM como "Follow-up finalizado" para manter o funil limpo.',
      message: 'Oi, [Nome]! Para não te incomodar, vou encerrar seu atendimento por aqui hoje.\nQuando decidir garantir sua elétrica em [Cidade], é só chamar que retomo imediatamente!'
    }
  ],

  // =========================================================
  // 4. QUEBRA DE OBJEÇÕES (TODAS ESTRITAMENTE <= 2 LINHAS)
  // =========================================================
  objections: [
    {
      id: 'obj-cnh',
      category: 'Documentação',
      symptom: 'Precisa de CNH, emplacamento ou IPVA?',
      guidance: 'Envie o vídeo curto do Instagram explicando a regulamentação de autopropelidos (até 1000W e 32 km/h).',
      response: 'Não precisa de CNH, não precisa emplacar e não paga IPVA — é autopropelido dentro da lei (até 1000W e 32 km/h).\nÉ zero burocracia: recebeu, já pode rodar. Seria para trabalho, faculdade ou passeio?'
    },
    {
      id: 'obj-carga',
      category: 'Energia & Bateria',
      symptom: 'Como carrega? Demora muito ou pesa na conta de luz?',
      guidance: 'Envie o Reels carregando na tomada comum. Evite dizer apenas "demora 8 horas" — conecte à rotina noturna.',
      response: 'Carrega na tomada comum bivolt (110V/220V) à noite enquanto você dorme e custa menos de R$ 1,50 a carga.\nQuantos km você costuma rodar por dia no seu trajeto?'
    },
    {
      id: 'obj-confianca',
      category: 'Confiança',
      symptom: 'Tenho medo de comprar sem ver / É confiável?',
      guidance: 'Cite o endereço físico da loja parceira na cidade e o pagamento somente no ato da entrega (nas cidades COD).',
      response: 'Temos loja física parceira em [Cidade] ([Endereço]) e nas áreas diretas você só paga na hora que receber montada.\nPrefere receber em casa pagando na entrega ou agendar uma visita?'
    },
    {
      id: 'obj-preco',
      category: 'Preço & Desconto',
      symptom: 'Achei caro / Faz um desconto maior?',
      guidance: 'Não ofereça desconto de imediato. Compare com gasolina/Uber. Para fechamento à vista, limite máximo autorizado: R$ 100.',
      response: 'O que se gasta por mês com gasolina ou Uber já paga a parcela da [Modelo], sem IPVA nem manutenção de motor.\nPara fechamento à vista hoje consigo condição especial de R$ 100 de desconto — vamos reservar?'
    },
    {
      id: 'obj-conjuge',
      category: 'Decisão',
      symptom: 'Vou pensar / Preciso falar com meu cônjuge ou família',
      guidance: 'Envie foto/vídeo do modelo para facilitar a conversa em família e agende follow-up em 24h no CRM.',
      response: 'Com certeza, decisão em família é sempre melhor — vou te enviar fotos de perto da [Modelo] para mostrar.\nPosso retornar amanhã pela manhã para saber qual cor vocês escolheram?'
    },
    {
      id: 'obj-boleto',
      category: 'Pagamento',
      symptom: 'Aceita boleto bancário, carnê ou financiamento?',
      guidance: 'Não trabalhamos com boleto (taxa de aprovação de apenas 5%). Se não possuir PIX ou cartão, desqualifique rapidamente.',
      response: 'Trabalhamos somente à vista (PIX/dinheiro) ou em até 12x no cartão de crédito (podendo dividir em 2 cartões).\nNão fazemos boleto nem financiamento — você prefere simular no cartão ou à vista?'
    },
    {
      id: 'obj-cartao-vira',
      category: 'Pagamento',
      symptom: 'Meu cartão só vira no dia X / Estou sem limite total',
      guidance: 'Sugira dividir em 2 cartões ou entrada no PIX + cartão. Se aguardar a virada, agende lembrete 1 dia antes no CRM.',
      response: 'Podemos dividir entre dois cartões ou fazer uma entrada no PIX + restante no cartão para garantir sua cor hoje.\nPrefere simular assim ou deixar pré-reservado para o dia da virada?'
    },
    {
      id: 'obj-ladeira',
      category: 'Técnico',
      symptom: 'Sobe ladeira? Aguenta peso com garupa?',
      guidance: 'Envie vídeo real rodando na rua. Seja transparente: ladeiras urbanas normais sobem muito bem; ladeiras muito íngremes com sobrepeso não.',
      response: 'Suporta de 140 a 150 kg com garupa (conforme o modelo) e responde muito bem em subidas urbanas pelo torque elétrico.\nVocê costuma andar sozinho ou com garupa no dia a dia?'
    },
    {
      id: 'obj-chuva',
      category: 'Técnico',
      symptom: 'Pode pegar chuva? Como funciona a lavagem?',
      guidance: 'Regra oficial: diga sempre "RESISTENTE à água" (nunca "à prova d’água") e oriente a não atravessar alagamentos.',
      response: 'Ela é resistente à água (pega chuva normal igual celular), evitando apenas alagamentos fundos ou submersão.\nFicou mais alguma dúvida técnica ou já verificamos a entrega em [Cidade]?'
    },
    {
      id: 'obj-garantia',
      category: 'Garantia & Suporte',
      symptom: 'Como funciona a garantia e se precisar de peças?',
      guidance: '90 dias para motor, módulo e bateria. Retrovisor, carenagem e pneu não entram por mau uso/queda, mas temos todas as peças.',
      response: 'Você tem 90 dias de garantia de fábrica para motor, módulo e bateria, além de assistência técnica e peças locais.\nQual modelo do catálogo mais te interessou?'
    },
    {
      id: 'obj-litio-3000w',
      category: 'Técnico',
      symptom: 'Tem bateria de lítio ou modelo de 3000W?',
      guidance: 'Apresente como vantagem: chumbo/grafeno mantém preço acessível; até 1000W garante isenção de CNH e emplacamento.',
      response: 'Usamos chumbo/grafeno (~40 km, mantendo o preço acessível) e até 1000W justamente para isentar CNH e emplacamento.\nQuer conferir as cores disponíveis da [Modelo] em [Cidade]?'
    },
    {
      id: 'obj-crianca',
      category: 'Documentação',
      symptom: 'Criança ou adolescente pode pilotar?',
      guidance: 'Deixe claro que a decisão e responsabilidade de circulação por menores é exclusivamente dos pais/responsáveis.',
      response: 'Como autopropelido a lei não exige CNH, mas o uso por menores é de inteira responsabilidade dos pais (recomendado em condomínios/ruas calmas).\nSeria para uso em condomínio ou deslocamento urbano?'
    },
    {
      id: 'obj-visita-fds',
      category: 'Procrastinação',
      symptom: 'Fim de semana eu passo na loja para ver',
      guidance: 'Visitas abertas têm alta taxa de ausência. Crie a ponte imediata para Delivery (COD) ou confirme horário fixo de sábado (8h–12h).',
      response: 'Perfeito, sábado atendemos das 8h às 12h! Mas se ficar corrido, entregamos montada na sua porta sem taxa e você só paga na entrega.\nPrefere receber em casa ou reservar horário no sábado de manhã?'
    },
    {
      id: 'obj-pecas',
      category: 'Triagem',
      symptom: 'Quero comprar apenas pneu, bateria ou peças avulsas',
      guidance: 'Desqualifique no funil de vendas de scooters. Peças são prioritárias para clientes existentes (contato suporte/peças: 93 99125-4652).',
      response: 'Nosso estoque de peças de reposição é reservado prioritariamente para clientes que já possuem scooter Mundial.\nPara consulta de peças/revenda, você pode chamar nosso setor pelo (93) 99125-4652.'
    }
  ],

  // =========================================================
  // 5. MODELOS, LOJAS E CIDADES (PA & AM)
  // =========================================================
  models: [
    {
      id: 'zy-aro14-belem',
      name: 'Scooter Elétrica ZY (Aro 14)',
      cityRef: 'Belém / Santarém / Itaituba',
      priceCash: 3890,
      promoPrice: null,
      power: '500W',
      autonomy: 'Até 40 km',
      maxSpeed: '32 km/h',
      maxLoad: '140 kg',
      bikeWeight: '~50 kg',
      battery: 'Chumbo / Grafeno (Bivolt)',
      features: 'Farol de LED, painel digital, cesta/baú frontal, pedal assistido e encosto traseiro.',
      commission: 'R$ 76 a R$ 110+',
      image: 'assets/img/scooter-azul.jpg'
    },
    {
      id: 'zy-manaus-black',
      name: 'Scooter Elétrica ZY (Aro 14) — Manaus',
      cityRef: 'Manaus (Oferta)',
      priceCash: 3490,
      promoPrice: 2990,
      power: '500W',
      autonomy: 'Até 40 km',
      maxSpeed: '32 km/h',
      maxLoad: '140 kg',
      bikeWeight: '~50 kg',
      battery: 'Chumbo / Grafeno (Bivolt)',
      features: 'Pedal assistido, farol LED, painel digital e cesta frontal. Condição especial Manaus.',
      commission: 'R$ 76 a R$ 110+',
      image: 'assets/img/scooter-azul.jpg'
    },
    {
      id: 'aro16-agosto-mao',
      name: 'Scooter Aro 16 Agosto',
      cityRef: 'Manaus / Itaituba',
      priceCash: 3990,
      promoPrice: null,
      power: 'Até 800W (≤1000W)',
      autonomy: 'Até 40–45 km',
      maxSpeed: '32 km/h',
      maxLoad: '140–150 kg',
      bikeWeight: '~52 kg',
      battery: 'Chumbo / Grafeno (Bivolt)',
      features: 'Rodas Aro 16 para maior estabilidade urbana, pedal, farol LED, cesta e garupa.',
      commission: 'R$ 90 a R$ 120+',
      image: 'assets/img/scooter-azul.jpg'
    },
    {
      id: 'yng-a16',
      name: 'Scooter YNG A16',
      cityRef: 'Belém / Santarém / Itaituba',
      priceCash: 4890,
      promoPrice: 4490,
      power: 'Até 1000W',
      autonomy: 'Até 40–50 km',
      maxSpeed: '32 km/h',
      maxLoad: '150 kg',
      bikeWeight: '~55 kg',
      battery: 'Chumbo / Grafeno (Bivolt)',
      features: 'Design robusto, farol duplo LED, cesta reforçada, suporta até 150 kg com garupa.',
      commission: 'R$ 110 a R$ 145+',
      image: 'assets/img/scooter-vermelha-oferta.jpg'
    },
    {
      id: 'ew-power-top',
      name: 'Scooter EW Power (Linha Robusta)',
      cityRef: 'Belém / Santarém (sob consulta)',
      priceCash: 6490,
      promoPrice: null,
      power: 'Até 1000W',
      autonomy: 'Até 45–55 km',
      maxSpeed: '32 km/h',
      maxLoad: '150 kg',
      bikeWeight: '~60 kg',
      battery: 'Chumbo / Grafeno (Bivolt)',
      features: 'Visual estilo moto moderna, acabamento superior, painel completo e encosto de garupa.',
      commission: 'R$ 140 a R$ 161+',
      image: 'assets/img/scooter-ew-preta.jpg'
    }
  ],

  stores: [
    {
      id: 'belem',
      city: 'Belém - PA',
      crmTag: 'Motos Belém',
      address: 'Loja parceira física em Belém (enviar localização via atalho CRM após selecionar Motos Belém)',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Entrega grátis e montada (COD) em Belém, Ananindeua, Marituba, Benevides, Icoaraci e Jurunas.'
    },
    {
      id: 'manaus',
      city: 'Manaus - AM',
      crmTag: 'Scooters Manaus',
      address: 'Av. Álvaro Maia, 2166 - Adrianópolis, CEP 69057-035',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Entrega grátis e montada (COD) em Manaus. Interior (Tabatinga/Manicoré) via barco com pagamento antecipado.'
    },
    {
      id: 'santarem',
      city: 'Santarém - PA',
      crmTag: 'Motos STM',
      address: 'Av. Cuiabá, 1194 (ao lado do Hotel Universal) — Loja D’Kondo',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h30',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Entrega grátis (COD) em Santarém e Belterra (hoje ou próximo dia útil).'
    },
    {
      id: 'itaituba',
      city: 'Itaituba - PA',
      crmTag: 'Motos ITB',
      address: 'Loja parceira física em Itaituba (chip separado IBT — selecionar Motos ITB no CRM)',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Entrega local em Itaituba e atendimento à região de Trairão.'
    },
    {
      id: 'altamira',
      city: 'Altamira - PA',
      crmTag: 'Altamira',
      address: 'Operação parceira em Altamira - PA (confirmar disponibilidade local no grupo)',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Validar estoque físico local antes do fechamento.'
    }
  ],

  cities: [
    { name: 'Belém', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Na entrega (COD) ou loja', shipping: 'Grátis (montada)', note: 'Capital. Priorizar Delivery COD.' },
    { name: 'Ananindeua', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Na entrega (COD)', shipping: 'Grátis', note: 'Região Metropolitana de Belém.' },
    { name: 'Marituba', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Na entrega (COD)', shipping: 'Grátis', note: 'Região Metropolitana de Belém.' },
    { name: 'Benevides', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Na entrega (COD)', shipping: 'Grátis', note: 'Região Metropolitana de Belém.' },
    { name: 'Icoaraci', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Na entrega (COD)', shipping: 'Grátis', note: 'Distrito de Belém.' },
    { name: 'Jurunas', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Na entrega (COD)', shipping: 'Grátis', note: 'Bairro de Belém.' },
    { name: 'Santarém', state: 'PA', status: 'free', store: 'Motos STM', payment: 'Na entrega (COD) ou loja D’Kondo', shipping: 'Grátis (hoje ou amanhã)', note: 'Av. Cuiabá, 1194.' },
    { name: 'Belterra', state: 'PA', status: 'free', store: 'Motos STM', payment: 'Na entrega (COD)', shipping: 'Grátis (hoje ou amanhã)', note: 'Atendido via Santarém.' },
    { name: 'Itaituba', state: 'PA', status: 'free', store: 'Motos ITB', payment: 'Na entrega (COD) ou loja', shipping: 'Grátis', note: 'Chip separado (IBT).' },
    { name: 'Manaus', state: 'AM', status: 'free', store: 'Scooters Manaus', payment: 'Na entrega (COD) ou loja', shipping: 'Grátis', note: 'Av. Álvaro Maia, 2166 - Adrianópolis.' },
    { name: 'Altamira', state: 'PA', status: 'free', store: 'Altamira', payment: 'Confirmar estoque local', shipping: 'Entrega local', note: 'Validar estoque no grupo.' },

    { name: 'Barcarena', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Antecipado obrigatório', shipping: 'Barco (frete cliente)', note: 'Inclui Vila dos Cabanos.' },
    { name: 'Vila dos Cabanos', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Antecipado obrigatório', shipping: 'Barco via Barcarena (frete cliente)', note: 'Sai da base de Belém.' },
    { name: 'Bragança', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Antecipado obrigatório', shipping: 'Transportadora (frete cliente)', note: 'Catálogo de Belém.' },
    { name: 'Salinópolis (Salinas)', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Antecipado obrigatório', shipping: 'Transportadora (frete cliente)', note: 'Catálogo de Belém.' },
    { name: 'Santo Antônio do Tauá', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Antecipado obrigatório', shipping: 'Transportadora (frete cliente)', note: 'Catálogo de Belém.' },
    { name: 'Paragominas', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Antecipado obrigatório', shipping: 'Transportadora (frete cliente)', note: 'Catálogo de Belém.' },
    { name: 'Oriximiná', state: 'PA', status: 'dispatch', store: 'Motos STM / Manaus', payment: 'Antecipado obrigatório', shipping: 'Barco (frete cliente)', note: 'Confirmar base de saída no grupo.' },
    { name: 'Trairão', state: 'PA', status: 'dispatch', store: 'Motos ITB', payment: 'Retirada ITB ou envio', shipping: 'A combinar', note: 'Pronta entrega em Itaituba.' },
    { name: 'Tabatinga', state: 'AM', status: 'dispatch', store: 'Scooters Manaus', payment: 'Antecipado obrigatório', shipping: 'Barco (frete cliente)', note: 'Sai de Manaus.' },
    { name: 'Manicoré', state: 'AM', status: 'dispatch', store: 'Scooters Manaus', payment: 'Antecipado obrigatório', shipping: 'Barco (frete cliente)', note: 'Sai de Manaus.' },
    { name: 'Atalaia do Norte', state: 'AM', status: 'restricted', store: 'Scooters Manaus', payment: 'Antecipado (desmontada)', shipping: 'Somente desmontada', note: 'Não entrega montada.' },

    { name: 'Anajás', state: 'PA', status: 'none', store: 'Não atendemos', payment: '—', shipping: 'Sem cobertura', note: 'Informar atendimento apenas em Belém e região.' },
    { name: 'Porto de Moz', state: 'PA', status: 'none', store: 'Não atendemos', payment: '—', shipping: 'Sem cobertura', note: 'Fora da rota de entrega.' },
    { name: 'Boa Vista', state: 'RR', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Sem cobertura', note: 'Atuação exclusiva PA e AM.' },
    { name: 'Goiânia', state: 'GO', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Sem cobertura', note: 'Atuação exclusiva PA e AM.' },
    { name: 'Salvador', state: 'BA', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Sem cobertura', note: 'Atuação exclusiva PA e AM.' },
    { name: 'Maiquinique', state: 'BA', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Sem cobertura', note: 'Atuação exclusiva PA e AM.' }
  ],

  // =========================================================
  // 6. BASE DE CONSULTA RÁPIDA (FAQ TÉCNICO & OPERACIONAL)
  // =========================================================
  kbItems: [
    {
      id: 'kb-cnh',
      category: 'Documentação',
      title: 'CNH, Emplacamento e IPVA',
      tags: ['cnh', 'emplacamento', 'placa', 'ipva', 'habilitacao', 'lei', 'autopropelido', 'detran'],
      summary: 'Isento de CNH, emplacamento e IPVA (autopropelidos até 1000W e 32 km/h).',
      answer: 'Todos os modelos da Mundial são regulamentados como **autopropelidos** (potência de até 1.000W e velocidade máxima de 32 km/h), sendo **isentos de CNH, emplacamento e IPVA**. Não vendemos modelos de 3.000W justamente porque acima de 1.000W a legislação exige placa e habilitação.'
    },
    {
      id: 'kb-led-itens',
      category: 'Ficha Técnica',
      title: 'Farol de LED, Painel Digital, Baú e Pedal',
      tags: ['farol', 'led', 'painel', 'bau', 'cesta', 'pedal', 'itens', 'ficha'],
      summary: 'Modelos equipados com farol LED, painel digital, cesta/baú frontal e encosto.',
      answer: 'Os modelos a pronta entrega incluem **Farol de LED**, **Painel Digital**, **cesta/baú para carga** (mochila ou compras) e assento com encosto para garupa. Os modelos Aro 14 e Aro 16 (como Manaus) contam também com pedal assistido.'
    },
    {
      id: 'kb-carga-bateria',
      category: 'Ficha Técnica',
      title: 'Carregamento, Bateria (Chumbo/Grafeno) e Autonomia',
      tags: ['carregar', 'carregador', 'tomada', 'luz', 'energia', 'bivolt', 'bateria', 'litio', 'chumbo', 'grafeno', 'autonomia', '40km'],
      summary: 'Tomada comum bivolt (< R$ 1,50/carga, 6h–8h). Bateria Chumbo/Grafeno (~40 km). Não vendemos lítio.',
      answer: 'Carregador **bivolt (110V/220V)** em tomada comum, levando de **6h a 8h** (orientar carregar à noite) com custo inferior a **R$ 1,50**. Todas as baterias são de **Chumbo/Grafeno** (~40 km de autonomia). Não trabalhamos com lítio para manter o preço acessível.'
    },
    {
      id: 'kb-chuva',
      category: 'Ficha Técnica',
      title: 'Chuva e Lavagem',
      tags: ['chuva', 'agua', 'lavar', 'lavagem', 'alagamento', 'submersa', 'resistente'],
      summary: 'Resistente à água (chuva normal), não à prova d’água (proibido alagamento/submersão).',
      answer: 'A scooter é **resistente à água** (suporta chuva normal no trajeto e depois guardar em local coberto), mas **não é à prova d’água**: não pode atravessar alagamentos, ficar submersa ou receber jato forte direto nos componentes elétricos.'
    },
    {
      id: 'kb-peso-ladeira',
      category: 'Ficha Técnica',
      title: 'Peso da Scooter, Capacidade de Carga e Ladeiras',
      tags: ['peso', 'kg', 'quilos', '140', '150', '50kg', 'ladeira', 'subida', 'garupa'],
      summary: 'Scooter pesa ~50 kg, suporta 140 a 150 kg e sobe ladeiras urbanas normais bem.',
      answer: 'O modelo Aro 14 pesa cerca de **50 kg** e suporta **140 kg a 150 kg** conforme o modelo, levando garupa. Sobe ladeiras urbanas normais muito bem graças ao torque elétrico; ladeiras muito íngremes com excesso de peso não são indicadas.'
    },
    {
      id: 'kb-garantia',
      category: 'Garantia & Pós-Venda',
      title: 'Garantia de 90 Dias, Assistência e Peças',
      tags: ['garantia', '90 dias', 'defeito', 'manutencao', 'assistencia', 'pecas', 'retrovisor', 'carenagem', 'pneu'],
      summary: '90 dias para Motor, Módulo e Bateria. Assistência técnica e peças exclusivas para clientes.',
      answer: 'Garantia oficial de **90 dias** para **Motor, Módulo e Bateria** (defeito de fabricação). Carenagem, retrovisor e pneu furado não entram (mau uso/queda), mas temos assistência técnica e peças de reposição. Peças avulsas são prioritárias para clientes existentes (contato suporte/peças: `93 99125-4652`).'
    },
    {
      id: 'kb-pagamento',
      category: 'Comercial & Pagamento',
      title: 'Formas de Pagamento, Desconto Máximo e Boleto',
      tags: ['pagamento', 'pix', 'cartao', 'parcela', 'boleto', 'financiamento', 'desconto', '100', 'entrada', 'infinitetap'],
      summary: 'Apenas PIX/dinheiro ou Cartão até 12x (InfiniteTap). Zero boleto. Desconto máx. à vista: R$ 100.',
      answer: 'Aceitamos **à vista (PIX/dinheiro)** e **Cartão de Crédito em até 12x** (InfiniteTap 1 Dia Útil: 10x = 11,06% | 12x = 12,40%). Com entrada + cartão, passa-se o cartão primeiro e depois recebe a entrada. **Não fazemos boleto nem financiamento.** Limite de desconto à vista: **R$ 100,00**.'
    },
    {
      id: 'kb-crm',
      category: 'Operação CRM',
      title: 'Solução de Problemas no CRM (Catálogo, Instância e Pipeline)',
      tags: ['crm', 'bug', 'erro', 'catalogo', 'localizacao', 'nao envia', 'geral3', 'pipeline', 'desconectou', 'recibo', 'nf', 'nota fiscal'],
      summary: 'Selecionar Loja libera catálogo; instância ativa geral3; NF vai por e-mail (Nome, CPF, RG, Endereço).',
      answer: '• **Catálogo/localização não aparece:** selecione o Negócio/Loja no Card do Lead.\n• **Não envia mensagem:** leads antigos da instância `geral` não recebem (ativa: `geral3`); se for lead novo, faça logout/login ou avise o Dant se o WhatsApp desconectou.\n• **Pipeline instável:** acompanhe sempre pela aba **Chat**.\n• **Nota Fiscal:** enviada por e-mail mediante Nome completo, CPF, RG e Endereço.'
    },
    {
      id: 'kb-rotina',
      category: 'Operação CRM',
      title: 'Horários das Lojas, Daily, Checkpoint e Comissões',
      tags: ['horario', 'lojas', 'sabado', 'daily', 'checkpoint', 'comissao', 'suporte', 'dant', 'renner'],
      summary: 'Lojas: Seg–Sex 8h–12h / 14h–17h40 (STM 17h30) e Sáb 8h–12h. Daily 8h / Checkpoint 17h30 Brasília.',
      answer: '• **Lojas Parceiras:** Seg a Sex das 08h às 12h e das 14h às 17h40 (Santarém até 17h30); Sábado das 08h às 12h.\n• **Reuniões (Brasília):** Daily às 08h00 e Checkpoint às 17h30.\n• **Comissão:** média de **R$ 76 a R$ 161+ por venda** concluída e movida no CRM.'
    }
  ]
};
