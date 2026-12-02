/**
 * Base de Conhecimento, Operação e Treinamento
 * Mundial Mobilidade Elétrica / Mundial Scooters
 * Consolidado a partir de:
 * 1. Playbook Comercial Mundial Mobilidade (12 páginas)
 * 2. Playbook de Vendas de Alta Performance (15 páginas)
 * 3. Documento Objetivo da Reunião (3 páginas)
 * 4. Histórico Operacional Real do Time Comercial (Chat + Áudios Oficiais)
 */

window.MUNDIAL_DATA = {
  // Taxas InfiniteTap - Plano 1 Dia Útil (calibradas pelas simulações oficiais da operação:
  // 10x = 11,06% -> R$ 3.890 = 10x R$ 437,37; 12x = 12,40% -> R$ 4.490 = 12x R$ 427,13)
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

  models: [
    {
      id: 'zy-aro14-belem',
      name: 'Scooter Elétrica ZY / Entrada (Aro 14)',
      cityRef: 'Belém / Santarém / Itaituba',
      priceCash: 3890,
      promoPrice: null,
      power: '500W',
      autonomy: 'Até 40 km',
      maxSpeed: '32 km/h (limite legal)',
      maxLoad: '140 kg',
      bikeWeight: '~50 kg',
      battery: 'Chumbo / Grafeno (Bivolt 110V/220V)',
      features: 'Farol LED, painel digital de LED, cesta/baú frontal, pedal assistido, encosto traseiro.',
      colors: 'Preta, Cinza, Azul, Branca, Rosa, Rosê (consultar estoque local)',
      commission: 'R$ 76 a R$ 110+',
      image: 'assets/img/scooter-azul.jpg'
    },
    {
      id: 'zy-manaus-black',
      name: 'Scooter Elétrica ZY (Aro 14) — Oferta Manaus',
      cityRef: 'Manaus (Oferta Especial)',
      priceCash: 3490,
      promoPrice: 2990,
      power: '500W',
      autonomy: 'Até 40 km',
      maxSpeed: '32 km/h (limite legal)',
      maxLoad: '140 kg',
      bikeWeight: '~50 kg',
      battery: 'Chumbo / Grafeno (Bivolt 110V/220V)',
      features: 'Com pedal, farol LED, painel digital, cesta frontal. Oferta Black Friday exclusiva Manaus: R$ 2.990!',
      colors: 'Consultar disponibilidade atual em Manaus',
      commission: 'R$ 76 a R$ 110+',
      image: 'assets/img/scooter-azul.jpg'
    },
    {
      id: 'aro16-agosto-mao',
      name: 'Scooter Aro 16 Agosto — MAO / ITB',
      cityRef: 'Manaus / Itaituba',
      priceCash: 3990,
      promoPrice: null,
      power: '500W–800W (Autopropelido ≤1000W)',
      autonomy: 'Até 40–45 km',
      maxSpeed: '32 km/h (limite legal)',
      maxLoad: '140–150 kg',
      bikeWeight: '~52 kg',
      battery: 'Chumbo / Grafeno (Bivolt 110V/220V)',
      features: 'Rodas Aro 16 (mais estabilidade em piso irregular), pedal, farol LED, cesta frontal e assento para garupa.',
      colors: 'Preta / Consultar loja local',
      commission: 'R$ 90 a R$ 120+',
      image: 'assets/img/scooter-azul.jpg'
    },
    {
      id: 'yng-a16',
      name: 'Scooter YNG A16 / Intermediária',
      cityRef: 'Belém / Santarém / Itaituba',
      priceCash: 4890,
      promoPrice: 4490,
      power: 'Até 1000W (Isento de CNH)',
      autonomy: 'Até 40–50 km',
      maxSpeed: '32 km/h (limite legal)',
      maxLoad: '150 kg',
      bikeWeight: '~55 kg',
      battery: 'Chumbo / Grafeno (Bivolt 110V/220V)',
      features: 'Design robusto, farol duplo LED, cesta reforçada, suporta até 150 kg com garupa. Oferta Itaituba R$ 4.490 (12x R$ 427,13).',
      colors: 'Vermelha, Branca, Cinza, Azul, Preta, Rosa/Rosê (varia por cidade)',
      commission: 'R$ 110 a R$ 145+',
      image: 'assets/img/scooter-vermelha-oferta.jpg'
    },
    {
      id: 'ew-power-top',
      name: 'Scooter EW Power / Linha Robusta (Estilo Moto)',
      cityRef: 'Belém / Santarém (sob consulta de estoque)',
      priceCash: 6490,
      promoPrice: null,
      power: 'Até 1000W (Isento de CNH)',
      autonomy: 'Até 45–55 km',
      maxSpeed: '32 km/h (limite legal)',
      maxLoad: '150 kg',
      bikeWeight: '~60 kg',
      battery: 'Chumbo / Grafeno (Bivolt 110V/220V)',
      features: 'Visual estilo moto/Biz moderna, acabamento premium, painel completo, encosto de garupa, sem CNH e sem emplacamento.',
      colors: 'Preta, Cinza, Azul, Branca',
      commission: 'R$ 140 a R$ 161+',
      image: 'assets/img/scooter-ew-preta.jpg'
    }
  ],

  stores: [
    {
      id: 'belem',
      city: 'Belém - PA',
      crmTag: 'Motos Belém',
      address: 'Loja parceira física em Belém (usar botão de 1 clique "Localização" no CRM após selecionar o negócio Motos Belém)',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h (Domingo fechado)',
      deliveryRule: 'Entrega GRÁTIS e montada em Belém e Região Metropolitana (Ananindeua, Marituba, Icoaraci, Benevides, Jurunas). Pagamento no ato da entrega (COD)!',
      interiorRule: 'Interior do PA (Barcarena, Bragança, Salinópolis, Santo Antônio do Tauá, Paragominas): envio via barco ou transportadora com pagamento antecipado e frete por conta do cliente.'
    },
    {
      id: 'manaus',
      city: 'Manaus - AM',
      crmTag: 'Scooters Manaus',
      address: 'Av. Álvaro Maia, 2166 - Adrianópolis, CEP 69057-035',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h (Atenção a feriados locais!)',
      deliveryRule: 'Entrega GRÁTIS e montada em Manaus com pagamento na entrega (COD).',
      interiorRule: 'Interior do AM (Tabatinga, Manicoré): envio via barco com pagamento antecipado e frete do cliente. Atalaia do Norte: não entrega (ou somente desmontada sob consulta).'
    },
    {
      id: 'santarem',
      city: 'Santarém - PA',
      crmTag: 'Motos STM',
      address: 'Av. Cuiabá, 1194 (ao lado do Hotel Universal) — Loja D’Kondo',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h30',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Entrega GRÁTIS em Santarém e Belterra (entrega em hoje ou amanhã, pagamento na entrega!).',
      interiorRule: 'Oriximiná: atendido via Santarém/Manaus (consultar envio de barco com Dant). Modelos com bagageiro e estilo Biz frequentemente disponíveis em STM.'
    },
    {
      id: 'itaituba',
      city: 'Itaituba - PA',
      crmTag: 'Motos ITB (chip separado)',
      address: 'Loja parceira física em Itaituba - PA (selecionar "Motos ITB" no Card do Lead para liberar localização e catálogo)',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Entrega GRÁTIS em Itaituba e atendimento para cidades próximas como Trairão (pronta entrega em Itaituba).',
      interiorRule: 'Atenção: Itaituba opera em um chip separado (IBT / Motos ITB). Sempre verifique a tag do lead.'
    },
    {
      id: 'altamira',
      city: 'Altamira - PA',
      crmTag: 'Altamira (consultar estoque local)',
      address: 'Loja parceira estratégica em Altamira - PA (confirmar disponibilidade atual com a operação antes de ofertar).',
      hoursWeek: 'Seg a Sex: 08h às 12h e 14h às 17h40',
      hoursSat: 'Sábado: 08h às 12h',
      deliveryRule: 'Operação regional prevista no Playbook Comercial. Validar estoque físico local no grupo antes do fechamento.',
      interiorRule: 'Consultar operação para cidades vizinhas.'
    }
  ],

  cities: [
    // PA - Belém e Região Metropolitana (Entrega Grátis COD)
    { name: 'Belém', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Pagamento na entrega (COD) ou loja', shipping: 'Grátis (montada na porta)', note: 'Capital. Priorizar Delivery COD!' },
    { name: 'Ananindeua', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Pagamento na entrega (COD)', shipping: 'Grátis', note: 'Região Metropolitana de Belém. Usar catálogo de Belém.' },
    { name: 'Marituba', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Pagamento na entrega (COD)', shipping: 'Grátis', note: 'Região Metropolitana de Belém. Entrega normalmente.' },
    { name: 'Benevides', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Pagamento na entrega (COD)', shipping: 'Grátis', note: 'Próximo de Belém. Entrega normalmente.' },
    { name: 'Icoaraci', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Pagamento na entrega (COD)', shipping: 'Grátis', note: 'Distrito de Belém. Entrega normalmente.' },
    { name: 'Jurunas', state: 'PA', status: 'free', store: 'Motos Belém', payment: 'Pagamento na entrega (COD)', shipping: 'Grátis', note: 'Bairro de Belém. Usar catálogo de Belém.' },

    // PA - Santarém e região
    { name: 'Santarém', state: 'PA', status: 'free', store: 'Motos STM', payment: 'Pagamento na entrega (COD) ou loja D’Kondo', shipping: 'Grátis (hoje ou amanhã)', note: 'Av. Cuiabá, 1194 (ao lado do Hotel Universal) - Loja D’Kondo.' },
    { name: 'Belterra', state: 'PA', status: 'free', store: 'Motos STM', payment: 'Pagamento na entrega (COD)', shipping: 'Grátis (hoje ou amanhã)', note: 'Região de Santarém. Não cobra frete no preço de tabela.' },

    // PA - Itaituba e região
    { name: 'Itaituba', state: 'PA', status: 'free', store: 'Motos ITB', payment: 'Pagamento na entrega (COD) ou loja', shipping: 'Grátis', note: 'Sigla ITB/IBT (chip separado). Pronta entrega local.' },
    { name: 'Trairão', state: 'PA', status: 'dispatch', store: 'Motos ITB', payment: 'Retirada em Itaituba ou envio combinado', shipping: 'Consultar frete/retirada', note: 'Cidade próxima a Itaituba. Enviar catálogo de Itaituba e avisar pronta entrega em ITB.' },
    { name: 'Altamira', state: 'PA', status: 'free', store: 'Altamira', payment: 'Confirmar estoque com operação', shipping: 'Entrega local', note: 'Praça listada no Playbook Comercial.' },

    // AM - Manaus
    { name: 'Manaus', state: 'AM', status: 'free', store: 'Scooters Manaus', payment: 'Pagamento na entrega (COD) ou loja', shipping: 'Grátis', note: 'Av. Álvaro Maia, 2166 - Adrianópolis, 69057-035. Oferta Black Friday ZY R$ 2.990!' },

    // PA e AM - Despacho (Barco / Transportadora / Pagamento Antecipado)
    { name: 'Barcarena', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Coloca no barco (frete por conta do cliente)', note: 'Interior próximo a Belém (inclui Vila dos Cabanos). Envio via barco.' },
    { name: 'Vila dos Cabanos', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Barco via Barcarena (frete do cliente)', note: 'Fica em Barcarena - PA. Regra de barco + pagamento antecipado.' },
    { name: 'Bragança', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Despacho (frete do cliente)', note: 'Usar catálogo de Belém.' },
    { name: 'Salinópolis (Salinas)', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Despacho via transportadora (frete do cliente)', note: 'Usar catálogo de Belém.' },
    { name: 'Santo Antônio do Tauá', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Despacho via transportadora (frete do cliente)', note: 'Usar catálogo de Belém.' },
    { name: 'Paragominas', state: 'PA', status: 'dispatch', store: 'Motos Belém', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Despacho via transportadora (frete do cliente)', note: 'Município mais próximo atendido: Belém.' },
    { name: 'Oriximiná', state: 'PA', status: 'dispatch', store: 'Motos STM / Manaus', payment: 'Pagamento ANTECIPADO', shipping: 'Envio de barco (confirmar origem com Dant)', note: 'Atendemos! Confirmar se sai por Santarém ou Manaus conforme estoque.' },
    { name: 'Tabatinga', state: 'AM', status: 'dispatch', store: 'Scooters Manaus', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Coloca no barco (frete por conta do cliente)', note: 'Interior do Amazonas. Sai de Manaus via barco.' },
    { name: 'Manicoré', state: 'AM', status: 'dispatch', store: 'Scooters Manaus', payment: 'Pagamento ANTECIPADO obrigatório', shipping: 'Coloca no barco (frete por conta do cliente)', note: 'Interior do Amazonas. Sai de Manaus via barco.' },
    { name: 'Atalaia do Norte', state: 'AM', status: 'restricted', store: 'Scooters Manaus', payment: 'Somente antecipado se desmontada', shipping: 'Não entrega montada (só desmontada)', note: 'Logística difícil. Só se o cliente aceitar receber desmontada pagando frete.' },

    // Não atendidos (Desqualificar)
    { name: 'Anajás', state: 'PA', status: 'none', store: 'Não atendemos', payment: '—', shipping: 'Não entregamos', note: 'Interior do Marajó. Informar que só entregamos em Belém e região.' },
    { name: 'Porto de Moz', state: 'PA', status: 'none', store: 'Não atendemos', payment: '—', shipping: 'Não entregamos', note: 'Não conseguimos entregar lá.' },
    { name: 'Boa Vista', state: 'RR', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Não entregamos', note: 'Fora do PA e AM. Não temos loja nem envio.' },
    { name: 'Goiânia', state: 'GO', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Não entregamos', note: 'Fora do PA e AM. Desqualificar lead rapidamente.' },
    { name: 'Salvador', state: 'BA', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Não entregamos', note: 'Só atendemos Pará (PA) e Amazonas (AM).' },
    { name: 'Maiquinique', state: 'BA', status: 'none', store: 'Desqualificado', payment: '—', shipping: 'Não entregamos', note: 'Bahia — fora da área de cobertura (somente PA e AM).' }
  ],

  kbItems: [
    // PRODUTO E TÉCNICO
    {
      id: 'cnh-emplacamento',
      category: 'Técnico & Lei',
      title: 'Precisa de CNH, emplacamento, IPVA ou capacete?',
      tags: ['cnh', 'carteira', 'habilitacao', 'emplacamento', 'placa', 'ipva', 'documento', 'capacete', 'autopropelido', 'lei', 'detran', 'burocracia'],
      summary: 'NÃO! Nenhum modelo da Mundial exige CNH, emplacamento ou pagamento de IPVA.',
      answer: 'Todos os modelos comercializados pela Mundial Mobilidade são classificados pela legislação como **veículos autopropelidos** (potência de até 1.000W e velocidade máxima limitada a 32 km/h). Por isso, são **100% isentos de CNH, emplacamento, licenciamento e IPVA** (e pela regulamentação de autopropelidos, dispensam burocracia tradicional — o cliente sai pilotando no mesmo dia).',
      script: 'Não precisa de CNH, não paga IPVA e não precisa emplacar! Nossas scooters são regulamentadas como autopropelidos (até 1000W e 32 km/h). É zero burocracia: recebeu, já sai pilotando hoje mesmo! Você pretende usar mais para o trabalho ou dia a dia?',
      alert: 'Regra de ouro: Nunca prometa velocidade acima de 32 km/h ou potência acima de 1000W, pois acima disso a lei exige CNH e placa.',
      source: 'Playbook Comercial + Áudio Oficial Dant'
    },
    {
      id: 'velocidade-potencia',
      category: 'Técnico & Lei',
      title: 'Qual a velocidade máxima e potência? Temos modelos de 3000W?',
      tags: ['velocidade', 'km', '32', 'potencia', 'watts', '500w', '1000w', '3000w', 'rapida', 'corre', 'motor'],
      summary: 'Velocidade máxima de até 32 km/h e motores entre 500W e 1000W. NÃO vendemos 3000W.',
      answer: 'Todos os nossos modelos atingem no máximo **32 km/h** e têm potência até **1.000W** (ex: linha entrada 500W). **Não trabalhamos com modelos de 3.000W**, porque acima de 1.000W ou 32 km/h o veículo deixa de ser autopropelido e passa a exigir **CNH, emplacamento, licenciamento e IPVA**, perdendo o principal diferencial de economia e zero burocracia.',
      script: 'Nossos modelos vão até 32 km/h com potência dentro do limite legal de autopropelidos (até 1000W). Não trabalhamos com 3000W justamente porque acima de 1000W a lei já obriga emplacamento, IPVA e CNH — nosso foco é te dar mobilidade com economia máxima e zero burocracia!',
      alert: 'Se o cliente insistir em moto 3000W (alta cilindrada elétrica), informe educadamente que não trabalhamos com essa categoria.',
      source: 'Áudio Oficial Dant (WhatsApp Comercial)'
    },
    {
      id: 'carregamento-energia',
      category: 'Técnico & Lei',
      title: 'Como carrega? Quanto tempo demora e quanto gasta de energia?',
      tags: ['carregar', 'carregador', 'tomada', 'luz', 'energia', 'conta', 'bivolt', '110', '220', 'horas', 'tempo', 'quanto gasta'],
      summary: 'Tomada comum bivolt (110V/220V), 6h a 8h para carga total e custa menos de R$ 1,50!',
      answer: 'A scooter acompanha carregador normal **bivolt (110V e 220V)** — basta plugar na tomada comum de casa, igual a um celular! Uma carga completa leva em média **6 a 8 horas** e consome **menos de R$ 1,50** na conta de luz.',
      script: 'Ela carrega na tomada comum de casa, igual celular (é bivolt 110V/220V)! Uma carga completa custa menos de R$ 1,50 na conta de luz. O pessoal costuma colocar na tomada à noite quando vai dormir — ou no trabalho — e no dia seguinte já está 100% pronta para rodar! Quantos km você costuma fazer por dia?',
      alert: 'Dica do Renner: Evite responder seco "demora 6 a 8 horas" — use a narrativa de rotina ("coloca para carregar à noite enquanto dorme e acorda pronta").',
      source: 'Playbook Comercial + Áudio Oficial Renner & Dant'
    },
    {
      id: 'bateria-autonomia-litio',
      category: 'Técnico & Lei',
      title: 'Qual o tipo de bateria (chumbo/grafeno ou lítio) e qual a autonomia?',
      tags: ['bateria', 'litio', 'chumbo', 'grafeno', 'autonomia', 'dura', 'quantos km', '40km', 'trocar bateria'],
      summary: 'Todas são de Chumbo/Grafeno (~40 km de autonomia). NÃO trabalhamos com lítio.',
      answer: 'Todas as nossas scooters utilizam **bateria de Chumbo / Grafeno**, com autonomia média de **40 km por carga** (variando conforme peso e relevo). **Não trabalhamos com bateria de lítio** porque só uma bateria de lítio custaria praticamente o preço da scooter inteira — mantendo grafeno/chumbo conseguimos oferecer preços super acessíveis com ótimo custo-benefício. (Caso cliente antigo precise de bateria de reposição, referência de preço em Santarém ~R$ 990).',
      script: 'Nossos modelos usam bateria de chumbo/grafeno, com autonomia média de até 40 km por carga! Não trabalhamos com lítio justamente para manter o preço acessível (só uma bateria de lítio custaria o valor de uma moto inteira). Para o trajeto urbano diário, ela atende com sobra!',
      alert: 'Nunca diga que tem lítio! Confirme sempre que todas são chumbo/grafeno.',
      source: 'Chat Operacional + Áudio Oficial Dant'
    },
    {
      id: 'chuva-lavagem',
      category: 'Técnico & Lei',
      title: 'Pode pegar chuva? Como deve ser feita a lavagem?',
      tags: ['chuva', 'agua', 'molhar', 'lavar', 'lavagem', 'alagamento', 'prova dagua', 'resistente', 'submersa'],
      summary: 'É RESISTENTE à água (pode pegar chuva normal), mas NÃO é à prova d’água (não pode ficar submersa ou passar em alagamento).',
      answer: 'Explique com transparência usando a analogia do celular: a scooter é **resistente à água**, mas **não é à prova d’água**. Pegar uma chuva no trajeto e depois guardar em local coberto não dá problema. Porém, **não pode passar dentro de alagamentos, ficar submersa ou receber jato de água direto nas partes elétricas/bateria** na lavagem (lave com pano úmido e cuidado nas conexões).',
      script: 'Ela é resistente à água! Pegar uma chuva no caminho e depois guardar na sombra não tem problema nenhum — é igual um celular: respingo e chuva normal suporta tranquilo, o que não pode é atravessar alagamento fundo ou deixar submersa na água, combinado?',
      alert: 'Diferença crítica ensinada pelo Dant: diga "resistente à água" e deixe claro sobre alagamentos para evitar problemas futuros de garantia por mau uso.',
      source: 'Áudio Oficial Dant (WhatsApp Comercial)'
    },
    {
      id: 'peso-ladeira-garupa',
      category: 'Técnico & Lei',
      title: 'Quanto peso suporta? Qual o peso da moto? Sobe ladeira com garupa?',
      tags: ['peso', 'kilos', 'kg', '140', '150', '50kg', 'ladeira', 'subida', 'morro', 'garupa', 'duas pessoas', 'pedal'],
      summary: 'Moto pesa ~50 kg (aro 14), suporta 140 kg a 150 kg com garupa e sobe ladeiras urbanas normais muito bem.',
      answer: 'A scooter (modelo aro 14) pesa em média **50 kg** (super leve e fácil de manobrar) e suporta **140 kg a 150 kg** dependendo do modelo, levando piloto + garupa tranquilamente. Em **ladeiras urbanas normais** com peso dentro do limite, sobe muito bem graças ao torque elétrico imediato (e modelos com pedal ainda permitem auxiliar se precisar). Apenas ladeiras extremamente íngremes com excesso de peso não são recomendadas.',
      script: 'Ela é super leve (cerca de 50 kg), mas aguenta tranquilo até 140 a 150 kg (conforme o modelo), levando garupa de boa! Como o motor elétrico tem torque imediato, para subidas normais da cidade ela responde super bem.',
      alert: 'Seja realista: se o cliente morar em um morro extremamente íngreme e andar sempre no limite de peso, alinhe a expectativa ou ofereça um modelo mais forte (YNG A16 / EW Power).',
      source: 'Playbook Comercial + Áudio Oficial Dant & Renner'
    },
    {
      id: 'crianca-menor',
      category: 'Técnico & Lei',
      title: 'Criança ou adolescente pode pilotar a scooter?',
      tags: ['crianca', 'criança', 'menor', 'idade', 'filho', 'adolescente', 'escola', 'condominio'],
      summary: 'A lei de autopropelidos não exige CNH, mas o uso por menores é responsabilidade total dos pais.',
      answer: 'Pela legislação de autopropelidos, não há exigência de CNH. Entretanto, **o uso por crianças ou menores de idade é de inteira responsabilidade dos pais/responsáveis**. É comum pais comprarem para uso supervisionado dentro de condomínios fechados ou ruas calmas, mas **não recomendamos colocar crianças em avenidas movimentadas** — e a loja não se responsabiliza pelo mau uso no trânsito.',
      script: 'Como é um veículo autopropelido, a lei não exige CNH. Muitos pais compram para os filhos usarem com supervisão dentro de condomínio ou ruas tranquilas, mas a decisão e responsabilidade de onde o menor vai circular é sempre dos pais, evitando avenidas movimentadas.',
      alert: 'Sempre deixe clara a responsabilidade parental para proteger a marca e orientar o cliente com ética.',
      source: 'Áudio Oficial Dant (WhatsApp Comercial)'
    },
    {
      id: 'garantia-manutencao-pecas',
      category: 'Pós-Venda & Garantia',
      title: 'Como funciona a garantia, manutenção e venda de peças?',
      tags: ['garantia', '90 dias', 'defeito', 'manutencao', 'assistencia', 'tecnico', 'pecas', 'peças', 'pneu', 'bateria', 'carenagem', 'retrovisor', 'alarme'],
      summary: 'Garantia de 90 dias para Motor, Módulo e Bateria. Temos assistência técnica e peças de reposição (exclusivo para clientes).',
      answer: 'Oferecemos **90 dias de garantia** para **Motor, Módulo e Bateria** — que são os únicos componentes sujeitos a defeito de fabricação. Itens estéticos ou de desgaste/queda por mau uso (**carenagem, retrovisor, pneu furado**) não entram na garantia. Porém, temos **assistência técnica especializada e todas as peças de reposição**! Atenção: **peças avulsas são vendidas apenas para clientes existentes** (se um lead novo vier só atrás de peças/pneu, desqualifique ou passe o contato de peças/parceiro: `93 99125-4652` ou encaminhe ao Dant).',
      script: 'Você tem 90 dias de garantia de fábrica para motor, módulo e bateria! Peças estéticas como retrovisor ou carenagem não entram por risco de queda/mau uso, mas fique tranquilo: temos assistência técnica especializada e todas as peças de reposição caso precise no futuro!',
      alert: 'Se um lead novo perguntar "vocês vendem só pneu/bateria/peças?", classifique como Desqualificado para venda de scooter (ou direcione para peças: 93 99125-4652 / Dant). Se um cliente pós-venda relatar defeito (ex: alarme), avise o Dant imediatamente no grupo.',
      source: 'Áudio Oficial Dant + Objetivo da Reunião'
    },
    {
      id: 'modelos-nao-trabalhamos',
      category: 'Técnico & Lei',
      title: 'Quais modelos/produtos NÃO vendemos? (Tank GM11, Jet Max, Starlink, Climatizadores)',
      tags: ['tank', 'gm11', 'jet max', 'blizzard', 'starlink', 'climatizador', 'climatizadores', 'carros', 'outro modelo', 'revenda', 'atacado'],
      summary: 'Vendemos apenas os modelos do catálogo local da loja. Leads de Starlink/climatizadores são de outra frente (passar pro Dant).',
      answer: 'Trabalhamos exclusivamente com os modelos ativos no catálogo de cada cidade (ex: ZY Aro 14, Aro 16 Agosto, YNG A16, EW Power). **Não temos** modelos como *Tank GM11* ou *Jet Max* — quando o cliente mandar foto de outro modelo, diga que não temos aquele exato, mas que nossos modelos do catálogo têm mecânica equivalente (muda apenas estética) e envie o catálogo! Se chegar lead perguntando sobre **Starlink** ou **climatizadores** (negócios legados do grupo), **não atenda** — avise o Dant que ele assume. Para interessados em **revenda/atacado + peças**, direcione ao contato `93 99125-4652`.',
      script: 'Esse modelo específico não temos no momento, mas trabalhamos com modelos a pronta entrega na sua cidade com a mesma potência e economia (muda só o design)! Vou te mandar o catálogo atualizado para você escolher sua cor preferida.',
      alert: 'Nunca invente estoque! Se tiver dúvida de cor ou modelo específico na cidade, pergunte no grupo antes de confirmar.',
      source: 'Histórico WhatsApp Comercial'
    },

    // PAGAMENTOS E SIMULAÇÕES
    {
      id: 'formas-pagamento',
      category: 'Pagamentos & Preços',
      title: 'Quais formas de pagamento aceitamos? Aceita boleto, carnê ou financiamento?',
      tags: ['pagamento', 'pix', 'dinheiro', 'cartao', 'credito', 'parcela', 'boleto', 'carne', 'financiamento', 'emprestimo', 'financiar', 'entrada'],
      summary: 'SOMENTE à vista (PIX/dinheiro) ou Cartão de Crédito em até 12x (com taxa InfiniteTap). NÃO fazemos boleto, carnê ou empréstimo!',
      answer: 'Aceitamos **à vista (PIX ou dinheiro)** e **Cartão de Crédito em até 12x** (com acréscimo da máquina InfiniteTap). O cliente pode parcelar o valor cheio (sem entrada obrigatória) **ou** dar qualquer valor de entrada (ex: R$ 300, R$ 400, R$ 1.000, R$ 2.000) e parcelar o restante no cartão. **Ordem de cobrança com entrada:** primeiro passa o cartão, depois recebe a entrada — tudo no ato! **NÃO fazemos boleto, carnê, financiamento bancário ou empréstimo** (a taxa de aprovação no boleto é de apenas 5% e trava a equipe). Se o cliente quiser empréstimo, ele deve buscar com o banco dele e pagar à vista conosco.',
      script: 'Trabalhamos com pagamento à vista (PIX/dinheiro) ou parcelado em até 12x no cartão de crédito (com ou sem entrada — você pode inclusive dividir em dois cartões se preferir!). Não trabalhamos com boleto ou financiamento bancário. Para ficar ainda melhor, você prefere simular à vista ou parcelado no cartão?',
      alert: 'Regra de produtividade: Lead que insiste em boleto/financiamento sem cartão ou dinheiro deve ser encerrado/desqualificado rápido para não gastar tempo de atendimento!',
      source: 'Objetivo da Reunião + Áudio Renner + Chat Dant'
    },
    {
      id: 'desconto-a-vista',
      category: 'Pagamentos & Preços',
      title: 'Posso dar desconto à vista? Qual o limite máximo autorizado?',
      tags: ['desconto', 'vista', 'baixar', 'preco', 'margem', 'limite', '100', 'negociacao', 'chorando'],
      summary: 'Desconto máximo autorizado à vista: R$ 100,00 (somente se o cliente pedir para fechar). NUNCA além disso sem aprovação!',
      answer: 'Nossos preços já são super agressivos (importação/atacado). Se o cliente estiver pronto para fechar **à vista** e pedir um desconto, você tem autonomia de **tirar até R$ 100,00** (ex: de R$ 4.890 para R$ 4.790). **Nunca** dê descontos maiores (como R$ 300 ou R$ 400) sem autorização expressa da gestão. Use o desconto como condição de urgência ("consigo segurar esse desconto especial para fecharmos hoje/amanhã").',
      script: 'Nossos preços já são de importação direta, bem abaixo do mercado! Mas como você vai fechar à vista, consigo liberar uma condição especial de R$ 100 de desconto para garantirmos a sua entrega hoje. Posso reservar sua cor agora?',
      alert: 'Lembre-se do caso real do Seu Rocha: pediu R$ 390 de desconto (4.500 na de 4.890), o time segurou firme nos R$ 4.790 com senso de urgência e FECHOU a venda!',
      source: 'Histórico WhatsApp Comercial (Dant Prado)'
    },
    {
      id: 'cartao-vira-dia-x',
      category: 'Pagamentos & Preços',
      title: 'O cliente disse: "Meu cartão só vira no dia X" — como contornar?',
      tags: ['cartao vira', 'virada', 'limite', 'fatura', 'dia 5', 'dia 10', 'dois cartoes', 'dividir', 'reservar'],
      summary: 'Sugira dividir entre 2 cartões, crie urgência com estoque/oferta limitada ou reserve no CRM com follow-up agendado.',
      answer: 'Quando o cliente tem interesse real mas esbarra na data de virada do cartão: 1) **Sugira dividir o pagamento** (ex: entrada no PIX + restante no cartão, ou dividir em 2 cartões de crédito); 2) **Crie senso de urgência** lembrando que o estoque local é enxuto e a condição atual pode acabar; 3) Se realmente só puder na data X, **reserve o modelo no CRM**, coloque em "Negociação em Aberto" e **agende follow-up** 1 dia antes da virada (e não esqueça de comunicar o grupo caso uma entrega seja adiada para não darem viagem perdida!).',
      script: 'Super entendo! Muitos clientes fazem assim: passam uma parte em um cartão e o restante em outro (ou uma entrada pequena no PIX) para já garantir a cor a pronta entrega hoje. Se preferir aguardar a virada, posso deixar pré-reservado no sistema para o dia [Dia] — mas como temos poucas unidades dessa cor, vamos travar o seu nome?',
      alert: 'Se uma entrega agendada for remarcada para o dia da virada do cartão, avise imediatamente no grupo de agendamentos para a logística não perder viagem!',
      source: 'Objetivo da Reunião + Chat Operacional'
    },
    {
      id: 'simulacao-parcelas-infinitetap',
      category: 'Pagamentos & Preços',
      title: 'Como calcular simulação de parcelas no cartão (InfiniteTap)?',
      tags: ['simulacao', 'simular', 'parcela', 'juros', 'taxa', 'infinitetap', 'maquininha', '10x', '12x', 'calculadora'],
      summary: 'Use a Calculadora InfiniteTap integrada neste sistema! (10x = 11,06% | 12x = 12,40% sobre o valor parcelado).',
      answer: 'As vendas parceladas no cartão usam o **InfiniteTap (Plano 1 Dia Útil)** com repasse de taxa ao cliente: `Valor Total Cobrado = Valor Restante ÷ (1 - Taxa)`. Para 12x a taxa é **12,40%** e para 10x é **11,06%**. Exemplo real: R$ 4.890 com R$ 400 de entrada → restante R$ 4.490 → 12x de **R$ 427,13**. Sempre deixe claro ao cliente que as parcelas são **no cartão de crédito**! Você pode simular instantaneamente na aba **Calculadora** aqui no sistema.',
      script: 'Simulei para você aqui! Com R$ [Entrada] de entrada no PIX, o restante fica em 12x de R$ [Parcela] no cartão de crédito — e você só paga na hora que receber a moto montada na sua casa! Qual cor você prefere?',
      alert: 'SEMPRE deixe explícito: "parcelas no cartão de crédito", para o cliente não achar que é boleto/crediário! E quando perguntar de parcela/entrega: LIGUE para fechar!',
      source: 'Capturas InfiniteTap + Chat Dant & Renner'
    },

    // FUNIL, CRM E PROCESSO DE VENDAS
    {
      id: 'regras-ouro-crm',
      category: 'CRM & Processo',
      title: 'Quais são as 6 Regras de Ouro do CRM Mundial?',
      tags: ['crm', 'regras', 'ouro', 'assumir', 'mensagens curtas', 'ligar', 'telefone', 'funil', 'estoque', 'postura'],
      summary: '1. Clique em Assumir | 2. Mensagens curtas (2-3 linhas) | 3. Postura calma | 4. Filtro de estoque/loja | 5. Telefone vende mais | 6. Funil atualizado.',
      answer: '1) **Regra do Clique Único ("Assumir")**: Nunca responda sem clicar em "Assumir" — isso vincula o lead e a comissão a você. 2) **Mensagens Curtas**: Máximo de 2 a 3 linhas, sempre terminando com uma pergunta. Textos longos assustam! 3) **Postura Calma e Didática**: Clientes têm medo de golpe online. 4) **Filtro de Estoque**: Sempre verifique a cidade/loja parceira e selecione o Negócio no Card do Lead antes de ofertar. 5) **Telefone Vende Mais**: Se o cliente perguntar prazo, entrega ou parcela — **PARE DE DIGITAR E LIGUE!** 6) **Funil Atualizado**: Mova o card sempre (MQL → SQL → Negociação em Aberto → Agendado / Entrega Solicitada → Venda Realizada / Perdido).',
      script: 'Perfeito, [Nome]! O modelo [Modelo] temos a pronta entrega em [Cidade] por [Valor] ou 12x no cartão. Vou te dar uma ligadinha rápida de 2 minutos para te explicar certinho como funciona a entrega, tudo bem?',
      alert: 'Lead sem clicar em "Assumir" não é de ninguém — você pode perder a comissão!',
      source: 'Playbook Comercial + Playbook Alta Performance'
    },
    {
      id: 'jornada-funil-8-etapas',
      category: 'CRM & Processo',
      title: 'Como funciona a Jornada de Vendas (Funil de 8 Etapas) e MQL vs SQL?',
      tags: ['funil', 'jornada', 'etapas', 'mql', 'sql', 'qualificacao', 'desqualificado', 'conversao', 'pipeline'],
      summary: '1. Lead WhatsApp → 2. Assumir → 3. Filtro de Estoque → 4. Abordagem 1 Clique → 5. Qualificação (SQL/Ligação) → 6A. Delivery (Ideal) ou 6B. Loja → 7. Recibo → 8. Comissão.',
      answer: '**Definições do Funil:**\n• **MQL (Marketing Qualified Lead)**: Chegou via anúncio (Meta Ads) e demonstrou interesse.\n• **SQL (Sales Qualified Lead)**: Lead qualificado (mora em cidade atendida, entendeu modelo/orçamento, tem PIX ou cartão).\n• **Cliente**: SQL que fechou compra.\n• **Desqualificado**: Mora fora do PA/AM, busca só peças ou insiste em boleto.\n**Fluxo obrigatório:** Assuma imediatamente → selecione a Loja/Negócio → dispare Catálogo + Áudio 1 min (atalho de raio) → qualifique a dor (uso/economia) → **ligue quando esquentar** → feche Delivery COD (prioridade máxima) ou agende visita → emita recibo → mova para Venda Realizada.',
      script: 'Olá, [Nome]! Tudo bem? Seja bem-vindo(a) à Mundial Mobilidade Elétrica! Acabei de enviar o catálogo de [Cidade] e um áudio rapidinho explicando tudo. Você busca a scooter mais para trabalho ou dia a dia?',
      alert: 'Tempo de resposta é crucial! Responder em segundos usando o ícone de raio (Respostas Rápidas) multiplica sua conversão.',
      source: 'Playbook Comercial + Objetivo da Reunião'
    },
    {
      id: 'delivery-vs-visita',
      category: 'CRM & Processo',
      title: 'Delivery (Entrega em Casa) vs Visita na Loja (Test-Drive): qual priorizar?',
      tags: ['delivery', 'entrega', 'cod', 'visita', 'loja', 'test drive', 'agendamento', 'procrastinacao', 'no show'],
      summary: 'PRIORIZE SEMPRE O DELIVERY (COD)! Entrega em casa = venda quase certa. Visita na loja tem alto risco de procrastinação/no-show.',
      answer: '**Agendar Entrega (IDEAL):** Caminho de venda quase certa! Quando o cliente entende o valor e a praticidade, reduza o atrito pedindo logo os dados de entrega — levamos montada na porta e ele só paga na entrega (COD), sem frete nas capitais/regiões atendidas!\n**Agendar Visita na Loja (ATENÇÃO):** Gera risco de procrastinação e furo (vários clientes no histórico agendavam e não compareciam). Use **apenas** quando o cliente faz muita questão do test-drive físico. Quando agendar visita: **nunca deixe agenda aberta** (use escolha dupla: "prefere amanhã de manhã ou à tarde?"), registre data/turno no CRM para lembrete automático e avise no grupo de agendamentos (nome, telefone, horário e modelo) para prepararem a loja!',
      script: 'Consigo colocar sua [Modelo] na rota de entrega aí em [Cidade] sem taxa de entrega, e você só paga na hora que receber a moto montadinha na sua porta! Qual seu endereço completo com ponto de referência?',
      alert: 'Se o cliente disser "fim de semana eu passo aí", crie a ponte para o Delivery: "Perfeito, deixei pré-agendado! Mas caso fique corrido, entregamos direto na sua casa sem taxa, prefere?"',
      source: 'Playbook Alta Performance + Áudio Renner + Objetivo da Reunião'
    },
    {
      id: 'dados-delivery-recibo-nf',
      category: 'CRM & Processo',
      title: 'Quais dados coletar para Entrega (Delivery), Recibo e Nota Fiscal?',
      tags: ['dados', 'entrega', 'fechamento', 'recibo', 'nota fiscal', 'nf', 'cpf', 'rg', 'email', 'localizacao', 'comissao'],
      summary: 'Entrega: Nome, E-mail, Telefone, Endereço + Localização + Modelo/Cor + Pagamento. Nota Fiscal: Nome, CPF, RG e Endereço (vai por e-mail).',
      answer: '**1. Dados para Fechamento de Entrega (enviar no grupo operacional + aba Pedido/Logística):**\n• Nome completo\n• E-mail\n• Telefone\n• Endereço completo com ponto de referência + **Localização (pin do WhatsApp)**\n• Modelo, cor escolhida e forma de pagamento (PIX ou Cartão/parcelas)\n\n**2. Nota Fiscal e Recibo:**\n• A **Nota Fiscal** é enviada por **e-mail** — para emitir, colete: **Nome completo, CPF, RG e Endereço completo**.\n• O **Recibo** pode ser gerado diretamente clicando no perfil do cliente na aba Chat do CRM.\n• **Comissão:** Só após o pagamento confirmado e card movido para **Venda Realizada / Concluída** a logística libera e sua comissão (média de **R$ 76 a R$ 161+ por venda**) é contabilizada!',
      script: 'Perfeito! Para eu reservar sua scooter na rota de entrega e emitir seu recibo, me manda por favor:\n• Nome completo:\n• E-mail:\n• Telefone:\n• Endereço completo com ponto de referência + localização:\n• Forma de pagamento (PIX ou Cartão):',
      alert: 'Sempre peça a localização (pin) junto com o endereço! Isso evita atraso do entregador.',
      source: 'Playbook Comercial + Histórico WhatsApp Dant & Renner'
    },
    {
      id: 'troubleshooting-crm',
      category: 'CRM & Processo',
      title: 'Problemas comuns no CRM: não envia mensagem, catálogo sumiu ou pipeline resetou',
      tags: ['erro', 'bug', 'nao envia', 'catalogo', 'localizacao', 'desconectou', 'instancia', 'geral3', 'pipeline', 'nao aparece', 'marcada', 'ligacao'],
      summary: 'Checklist rápido dos bugs reais do CRM e como resolver imediatamente sem perder venda.',
      answer: '• **Catálogo ou localização não aparece:** Você precisa selecionar primeiro o **Negócio/Loja** (Motos Belém, Motos STM, Motos ITB, Scooters Manaus) no Card do Lead!\n• **Não consigo enviar mensagem para um lead:** 1) Verifique se é lead antigo (antes de 17/11 / instância antiga `geral` — só a instância ativa `geral3` envia); 2) Se for lead novo, saia da conta, feche o app e entre de novo; 3) Se travar geral, o WhatsApp pode ter desconectado — avise o Dant imediatamente.\n• **Cliente respondeu marcando uma foto do catálogo e não aparece qual foi:** O CRM às vezes não exibe a foto citada — pergunte educadamente a cor/valor ou peça um print.\n• **Lead sumiu ou voltou na Pipeline:** Monitore sempre a **aba Chat** diretamente para nunca deixar nenhum lead novo no vácuo!\n• **Cliente ligou no WhatsApp:** A plataforma CRM não atende ligações de entrada — Dant avisa no grupo quem está ligando para você retornar.',
      script: 'Oi [Nome]! Vi que você gostou de um dos modelos do catálogo — para eu confirmar certinho a disponibilidade a pronta entrega em [Cidade], qual foi o valor ou a cor que você curtiu mais?',
      alert: 'Nunca deixe o lead esperando! Se o CRM desconectar, avise no grupo imediatamente e mantenha o atendimento ativo.',
      source: 'Histórico Real WhatsApp Comercial'
    },

    // PERSONAS E GATILHOS MENTAIS
    {
      id: 'personas-cliente-ideal',
      category: 'Vendas & Psicologia',
      title: 'Quem são as 2 Personas (Clientes Ideais) da Mundial e como abordar cada uma?',
      tags: ['persona', 'cliente ideal', 'mulher', 'mae', 'homem', 'economia', 'praticidade', 'bau', 'argumento'],
      summary: 'Persona 1: A Mãe/Mulher Prática (foco: praticidade, leveza, baú). Persona 2: O Homem Focado em Economia (foco: zero gasolina/IPVA/ônibus).',
      answer: '**1. A Mãe / Mulher Prática:**\n• Foco principal: **Praticidade e independência no dia a dia**.\n• Argumentos matadores: Scooter super leve (~50 kg), fácil de pilotar, sem CNH, **baú/cesta para carga** (mochila dos filhos, compras de mercado/escola), agilidade para ir ao trabalho sem depender de ônibus ou Uber.\n\n**2. O Homem Focado em Economia (geralmente mais idade):**\n• Foco principal: **Economia extrema e segurança**.\n• Argumentos matadores: Transporte leve e econômico, **zero gasolina, zero troca de óleo, zero filtro, zero IPVA**, carga de menos de R$ 1,50 na tomada, fugir do estresse e dos gastos do transporte público.',
      script: 'Para Mulheres/Mães: "Nossas scooters são super leves, já vêm com cesta/baú para mochila ou compras e não precisam de CNH! Pretende usar mais para levar os filhos ou trabalho?"\nPara Homens: "Com ela você elimina gasto com gasolina, óleo e IPVA, carregando na tomada por menos de R$ 1,50! Costuma rodar quantos km por dia mais ou menos?"',
      alert: 'Adapte seu vocabulário assim que identificar o perfil do lead na qualificação!',
      source: 'Playbook Comercial (Slide 3 & Slide 9)'
    },
    {
      id: 'gatilhos-mentais',
      category: 'Vendas & Psicologia',
      title: 'Quais são os 6 Gatilhos Mentais de Alta Conversão da Mundial?',
      tags: ['gatilho', 'gatilhos', 'psicologia', 'escassez', 'prova social', 'autoridade', 'seguranca', 'praticidade', 'economia', 'compromisso', 'escolha dupla'],
      summary: 'Segurança (Prova Física), Economia Imediata, Praticidade, Escassez Real, Prova Social, Autoridade e Compromisso (Escolha Dupla).',
      answer: '1. **Segurança (Prova Física):** Cite o endereço exato da loja parceira na cidade para eliminar o medo de golpe online.\n2. **Economia Imediata:** Compare com o gasto mensal de gasolina/Uber ("essa economia já paga a parcela da moto!").\n3. **Praticidade (Rotina):** Destaque leveza, baú/cesta e independência diária.\n4. **Escassez Real (Estoque):** "Aqui em [Cidade] só tenho 2 unidades nessa cor a pronta entrega hoje."\n5. **Prova Social:** "Muitos clientes aqui da região que fazem esse trajeto diário estão adorando o modelo."\n6. **Autoridade:** "Somos importadores diretos, veículo 100% elétrico, isento de CNH e emplacamento."\n7. **Compromisso (Escolha Dupla):** Nunca deixe a agenda aberta! Feche o cerco: *"Prefere receber amanhã de manhã ou à tarde?"*',
      script: 'Aqui em [Cidade] só temos mais 2 unidades dessa cor a pronta entrega hoje, e muitos clientes aqui da região estão trocando o gasto de Uber/gasolina por ela. Você prefere receber amanhã pela manhã ou à tarde?',
      alert: 'Nunca faça perguntas abertas como "quando você pode?". Dê sempre DUAS opções fechadas!',
      source: 'Playbook Comercial + Playbook Alta Performance'
    },
    {
      id: 'followup-cadencia',
      category: 'Vendas & Psicologia',
      title: 'Como fazer o Follow-up que Vende? (+24h, +48h e Pós-Visita)',
      tags: ['follow', 'followup', 'acompanhamento', 'vacuo', 'sumiu', '24h', '48h', 'resgate', 'pos visita'],
      summary: 'Cadência obrigatória: +24h (Resgate de dúvidas), +48h (Escassez de estoque), Pós-Visita / Cotação Estagnada (Resgate de reserva).',
      answer: 'Grande parte das vendas fecha no follow-up (como o caso real do Seu Rocha, acompanhado por dias até pagar!). Monitore diariamente sua etapa **"Negociação em Aberto"**:\n• **+24 horas (Resgate de Dúvidas):** Pergunte se viu o catálogo e áudio e se ficou alguma dúvida.\n• **+48 horas (Gatilho de Escassez):** Avise que chegaram/restam poucas unidades a pronta entrega na cidade.\n• **Pós-Visita / Cotação Estagnada:** Avise que ainda está segurando a unidade reservada na cidade e chame para fechar a entrega essa semana.',
      script: 'Oi, [Nome], tudo bem? Conseguiu dar uma olhada no catálogo e no áudio que te enviei ontem sobre as scooters de [Cidade]? Ficou alguma dúvida que eu possa te ajudar?',
      alert: 'Nunca deixe cliente qualificado esfriar sem retorno — quem faz follow-up consistente dobra a comissão!',
      source: 'Playbook Comercial (Slide 11) + Playbook Alta Performance'
    },

    // LOGÍSTICA, CIDADES, HORÁRIOS E ROTINA
    {
      id: 'cidades-horarios-lojas',
      category: 'Logística & Lojas',
      title: 'Onde temos lojas, quais os endereços e horários de funcionamento?',
      tags: ['loja', 'lojas', 'endereco', 'horarios', 'horario', 'sabado', 'abre', 'fecha', 'belem', 'manaus', 'santarem', 'itaituba', 'altamira'],
      summary: 'Atuamos SOMENTE no Pará (PA) e Amazonas (AM): Belém, Manaus, Santarém, Itaituba e Altamira. Seg-Sex 08h-12h / 14h-17h40; Sáb 08h-12h.',
      answer: 'Atuamos exclusivamente nos estados do **Pará (PA)** e **Amazonas (AM)**:\n• **Belém (PA)** (`Motos Belém`): Atende Belém, Ananindeua, Marituba, Benevides, Icoaraci e Jurunas com entrega grátis.\n• **Manaus (AM)** (`Scooters Manaus`): `Av. Álvaro Maia, 2166 - Adrianópolis, CEP 69057-035`.\n• **Santarém (PA)** (`Motos STM`): `Av. Cuiabá, 1194 (ao lado do Hotel Universal) — Loja D’Kondo`. Entrega grátis em Santarém e Belterra.\n• **Itaituba (PA)** (`Motos ITB` — chip separado): Pronta entrega local e atendimento a Trairão.\n• **Altamira (PA)**: Operação parceira regional.\n• **Horários:** Segunda a Sexta das **08h às 12h** e das **14h às 17h40** (Santarém até 17h30); **Sábado das 08h às 12h**; Domingo fechado (atenção a feriados locais!).',
      script: 'Temos loja física parceira aqui em [Cidade]! Nosso horário é de segunda a sexta das 8h às 12h e das 14h às 17h40, e aos sábados das 8h às 12h. Se preferir comodidade, entregamos montada na sua casa sem taxa e você só paga na entrega!',
      alert: 'Clientes fora do PA e AM (ex: Bahia, Goiás, Roraima) NÃO são atendidos — desqualifique rapidamente!',
      source: 'Playbook Comercial + Chat Operacional'
    },
    {
      id: 'interior-barco-frete',
      category: 'Logística & Lojas',
      title: 'Entregamos no interior do PA/AM? Como funciona barco, transportadora e frete?',
      tags: ['interior', 'frete', 'taxa', 'barco', 'transportadora', 'barcarena', 'braganca', 'salinas', 'salinopolis', 'paragominas', 'oriximina', 'tabatinga', 'manicore', 'taua', 'anajas', 'porto de moz'],
      summary: 'Capitais/RM: Frete GRÁTIS + pagamento na entrega. Interior atendido (barco/transportadora): Pagamento ANTECIPADO + frete por conta do cliente.',
      answer: '• **Frete GRÁTIS + Pagamento na Entrega (COD):** Belém, Ananindeua, Marituba, Benevides, Icoaraci, Jurunas, Manaus, Santarém, Belterra e Itaituba.\n• **Envio por Barco / Transportadora (Pagamento ANTECIPADO + Frete por conta do cliente):**\n  - Via Belém: Barcarena / Vila dos Cabanos (barco), Bragança, Salinópolis/Salinas, Santo Antônio do Tauá, Paragominas.\n  - Via Manaus/STM: Oriximiná, Tabatinga (barco), Manicoré (barco).\n• **Restrito / Não entregamos:** Anajás (PA), Porto de Moz (PA), Atalaia do Norte (só desmontada) e qualquer cidade fora do PA e AM.',
      script: 'Para [Cidade] nós conseguimos enviar sim (via barco/transportadora saindo da nossa base)! Nesse caso o frete fica por conta do cliente e o pagamento é feito antecipadamente (PIX ou link/cartão) antes do embarque. Quer que eu te passe as cores disponíveis?',
      alert: 'Use a ferramenta "Verificador de Cidades" na aba Ferramentas para consultar qualquer município em 1 segundo!',
      source: 'Histórico Real WhatsApp Comercial (Dant Prado)'
    },
    {
      id: 'rotina-daily-checkpoint-comissao',
      category: 'Rotina & Metas',
      title: 'Qual a rotina do vendedor (Daily, Checkpoint), suporte e quanto ganha de comissão?',
      tags: ['rotina', 'daily', 'checkpoint', 'reuniao', 'horario', '8h', '17h30', 'comissao', 'ganho', 'suporte', 'dant', 'renner', 'john', 'pix'],
      summary: 'Daily 08h00 (Brasília) + Checkpoint 17h30 (Brasília). Comissão média de R$ 76 a R$ 161+ por venda realizada!',
      answer: '• **Daily Matinal:** Todos os dias às **08h00 (Horário de Brasília)** para alinhamento de metas e foco do dia.\n• **Checkpoint de Fechamento:** **17h30 (Horário de Brasília)** — preparar números do dia: quantos leads atendidos, quantos agendamentos/visitas e quantos fechamentos.\n• **Suporte no WhatsApp:** Marcar **@Dant** (estoque, cores, entregas, horários de loja, simulações, pós-venda) ou **@Renner / John** (CRM, treinamento, estratégia, processos).\n• **Comissões:** Em média de **R$ 76 a R$ 161+ por venda** (variando conforme modelo). Preencha sempre a loja, etapa e produto de interesse no CRM e mova para **Venda Realizada** para contabilizar no fechamento!',
      script: 'Resumo do dia (Checkpoint 17h30):\n• Leads atendidos:\n• Agendamentos (Visitas / Entregas):\n• Vendas fechadas:\n• Principais objeções encontradas:',
      alert: 'Atenção ao fuso horário! Manaus tem 1h a menos que Brasília — as reuniões seguem o horário de BRASÍLIA (8h e 17h30).',
      source: 'Playbook Alta Performance + Objetivo da Reunião + WhatsApp'
    }
  ],

  objections: [
    {
      id: 'obj-cnh',
      category: 'Documentação',
      symptom: '“Precisa de CNH, emplacamento ou pagar IPVA?”',
      vaccine: 'Não precisa de CNH, não paga IPVA e não precisa emplacar! Nossos modelos são regulamentados como autopropelidos (até 1000W e 32 km/h). É zero burocracia: recebeu, sai pilotando hoje!',
      trigger: 'Autoridade + Zero Burocracia',
      tip: 'Use isso para gerar alívio imediato e já faça uma pergunta de avanço ("Você quer mais para trabalho ou dia a dia?").'
    },
    {
      id: 'obj-luz',
      category: 'Técnico',
      symptom: '“Como carrega? Demora muito? Vem caro na conta de luz?”',
      vaccine: 'Carrega na tomada comum de casa, igual celular (é bivolt 110V/220V)! Uma carga completa gasta menos de R$ 1,50. Você coloca para carregar à noite quando vai dormir e de manhã já está 100% pronta!',
      trigger: 'Economia Imediata + Praticidade',
      tip: 'Evite falar seco "demora 6 a 8 horas". Conecte o carregamento à rotina noturna ou do trabalho.'
    },
    {
      id: 'obj-golpe',
      category: 'Confiança',
      symptom: '“Tenho medo de comprar sem ver / Será que é golpe?”',
      vaccine: 'Fique tranquilo! Temos loja física parceira aqui em [Cidade] na [Endereço] e você pode ir conhecer com sua família. Além disso, no Delivery você só paga NA HORA que receber a moto montada na sua porta!',
      trigger: 'Segurança (Prova Física) + Risco Zero (COD)',
      tip: 'Citar o endereço exato + pagamento só na entrega desmonta 95% do medo de golpe.'
    },
    {
      id: 'obj-caro',
      category: 'Preço',
      symptom: '“Achei caro / Vou pensar / Faz um desconto maior?”',
      vaccine: 'Quanto você gasta hoje de gasolina, manutenção ou Uber por mês? Essa economia sozinha já paga a parcela da scooter! Nossos preços são de importação direta, mas se fechar à vista hoje consigo segurar R$ 100 de desconto para você.',
      trigger: 'Economia Real + Urgência',
      tip: 'Nunca ultrapasse R$ 100 de desconto à vista sem autorização da liderança. Traga o foco para o custo mensal evitado.'
    },
    {
      id: 'obj-boleto',
      category: 'Pagamento',
      symptom: '“Quero pagar no boleto / carnê / financiamento / empréstimo”',
      vaccine: 'Para manter esses preços diretos de fábrica, trabalhamos apenas à vista (PIX/dinheiro) ou em até 12x no cartão de crédito (você pode dar uma entrada ou dividir em 2 cartões). Não trabalhamos com boleto ou financiamento.',
      trigger: 'Clareza + Filtro Rápido',
      tip: 'Aprovação de boleto é só 5% e trava sua fila. Se o lead não tiver cartão nem PIX, encerre educadamente e desqualifique rápido!'
    },
    {
      id: 'obj-cartao-vira',
      category: 'Pagamento',
      symptom: '“Meu cartão só vira no dia X / Estou sem limite agora”',
      vaccine: 'Sem problemas! Você pode dar uma entrada no PIX e passar o restante no cartão, ou dividir entre dois cartões para já garantir a cor a pronta entrega hoje. Se preferir esperar a virada, posso pré-reservar para o dia [Dia]!',
      trigger: 'Escassez + Compromisso',
      tip: 'Sempre mova para "Negociação em Aberto" e agende follow-up para 1 dia antes da virada do cartão.'
    },
    {
      id: 'obj-longe',
      category: 'Logística',
      symptom: '“Moro longe / Vocês entregam na minha casa?”',
      vaccine: 'Entregamos sim! Em [Cidade] levamos a scooter montadinha na sua porta sem taxa de entrega e você só paga no ato! (Se for interior atendido: enviamos de barco/transportadora com pagamento antecipado). Qual seu bairro?',
      trigger: 'Comodidade + Risco Zero',
      tip: 'Consulte o Verificador de Cidades antes de prometer entrega grátis ou COD!'
    },
    {
      id: 'obj-ladeira',
      category: 'Técnico',
      symptom: '“Sobe ladeira? Aguenta peso com garupa?”',
      vaccine: 'Aguenta até 140–150 kg tranquilo com garupa! O motor elétrico tem torque imediato, então para subidas urbanas normais da cidade ela responde super bem (e os modelos com pedal ainda dão um apoio extra se precisar).',
      trigger: 'Confiança Técnica',
      tip: 'Seja honesto: ladeiras urbanas normais sobem muito bem; ladeiras muito íngremes com sobrepeso não são o ideal.'
    },
    {
      id: 'obj-chuva',
      category: 'Técnico',
      symptom: '“Pode pegar chuva? E para lavar, não queima?”',
      vaccine: 'Ela é resistente à água! Pegar uma chuva no caminho e depois guardar na sombra não dá problema — igual um celular na chuva. O único cuidado é não atravessar alagamento fundo nem deixar submersa na água.',
      trigger: 'Transparência + Autoridade',
      tip: 'Nunca diga "à prova d’água" — diga "resistente à água" e oriente sobre alagamentos.'
    },
    {
      id: 'obj-tempo',
      category: 'Procrastinação',
      symptom: '“Fim de semana eu passo aí na loja para ver”',
      vaccine: 'Perfeito, deixei pré-agendado para sábado das 8h às 12h! Mas caso fique corrido para você, nós entregamos direto na sua casa montada sem taxa e você só paga na entrega — o que prefere?',
      trigger: 'Ponte para Delivery + Escolha Dupla',
      tip: 'Visitas no fim de semana têm alta taxa de no-show. Sempre tente converter para Delivery!'
    },
    {
      id: 'obj-conjuge',
      category: 'Decisão',
      symptom: '“Vou falar com meu marido / minha esposa primeiro”',
      vaccine: 'Com certeza, decisão em família é sempre melhor! Vou te mandar um vídeo/foto de perto dela para mostrar para ele(a). Posso te dar um oi amanhã às 10h para saber qual cor vocês escolheram?',
      trigger: 'Empatia + Follow-up Agendado',
      tip: 'Mova no CRM para "Negociação em Aberto" e agende lembrete de retorno em 24h.'
    },
    {
      id: 'obj-litio-3000w',
      category: 'Técnico',
      symptom: '“Tem com bateria de lítio? Ou modelo de 3000W?”',
      vaccine: 'Trabalhamos com bateria de chumbo/grafeno (autonomia de ~40 km) e motores até 1000W justamente por dois motivos: 1) só uma bateria de lítio custaria o valor da moto inteira; 2) acima de 1000W a lei já obriga CNH, emplacamento e IPVA!',
      trigger: 'Autoridade + Custo-Benefício',
      tip: 'Mostre que a limitação é uma VANTAGEM financeira e legal para o cliente.'
    },
    {
      id: 'obj-pecas',
      category: 'Filtro',
      symptom: '“Quero comprar apenas pneu / bateria / peças avulsas”',
      vaccine: 'Nossa central aqui é focada na venda das scooters completas, e nosso estoque de peças é reservado prioritariamente para quem já é cliente Mundial. Para peças/parceiros, você pode falar no contato de suporte/peças (93 99125-4652).',
      trigger: 'Triagem Rápida',
      tip: 'Desqualifique o lead no funil de vendas de scooters para não sujar sua taxa de conversão.'
    },
    {
      id: 'obj-confianca-qualidade',
      category: 'Confiança',
      symptom: '“Como sei que é boa mesmo? E se der problema?”',
      vaccine: 'Você tem 90 dias de garantia de fábrica para motor, módulo e bateria, além de assistência técnica especializada e todas as peças de reposição aqui na região! Muitos clientes da sua cidade já estão rodando todo dia com ela.',
      trigger: 'Prova Social + Garantia Estruturada',
      tip: 'Se ainda hesitar muito, ofereça o test-drive presencial com data e turno marcados.'
    }
  ],

  scripts: [
    {
      id: 'sc-abertura-1',
      stage: '1º Contato',
      title: 'Abertura Padrão (1 Clique CRM)',
      badge: 'Recomendado',
      note: 'Dispare primeiro o Catálogo da cidade + Áudio 1 Min no ícone de raio (/), depois mande:',
      text: 'Olá, [Nome]! Acabei de enviar o catálogo de [Cidade] e um áudio rápido explicando tudo. ⚡\nVocê busca a scooter mais para trabalho ou dia a dia?'
    },
    {
      id: 'sc-abertura-2',
      stage: '1º Contato',
      title: 'Abertura Direta com Preço Inicial',
      badge: 'Alta Velocidade',
      note: 'Ideal para leads que chegam perguntando direto "qual o valor?"',
      text: 'Olá, [Nome]! Em [Cidade] nossos modelos partem de [Valor] à pronta entrega, sem CNH e sem placa! ⚡\nMandei o catálogo e um áudio rápido — qual modelo você curtiu mais?'
    },
    {
      id: 'sc-abertura-3',
      stage: '1º Contato',
      title: 'Abertura Consultiva',
      badge: 'Consultivo',
      note: 'Foca em descobrir imediatamente se o lead já tem preferência:',
      text: 'Olá, [Nome]! Vi seu interesse nas scooters elétricas da Mundial em [Cidade]. ⚡\nJá tem um modelo em mente ou quer ver as mais vendidas?'
    },
    {
      id: 'sc-qual-mulher',
      stage: 'Qualificação',
      title: 'Qualificação — Mulher / Mãe Prática',
      badge: 'Persona 1',
      note: 'Destaque leveza, cesta/baú e zero burocracia:',
      text: 'Nossas scooters são super leves, vêm com baú/cesta e não precisam de CNH!\nVocê pretende usar mais para levar os filhos ou ir ao trabalho?'
    },
    {
      id: 'sc-qual-homem',
      stage: 'Qualificação',
      title: 'Qualificação — Homem / Economia',
      badge: 'Persona 2',
      note: 'Destaque eliminação total de combustível, óleo e IPVA:',
      text: 'Com ela você zera gasolina, óleo e IPVA, carregando na tomada por menos de R$ 1,50!\nQuantos km você costuma rodar por dia mais ou menos?'
    },
    {
      id: 'sc-transicao-ligacao',
      stage: 'Transição (SQL)',
      title: 'Ponte para Ligação Ativa (Lead Quente)',
      badge: 'ALERTA: LIGUE!',
      note: 'Assim que o cliente perguntar de parcela, prazo ou entrega: PARE DE DIGITAR E LIGUE!',
      text: 'Perfeito, [Nome]! Temos a [Modelo] em [Cidade] por [Valor] à vista ou até 12x no cartão.\nVou te ligar rapidinho (2 min) para explicar a entrega, tudo bem?'
    },
    {
      id: 'sc-delivery-oferta',
      stage: 'Fechamento Delivery',
      title: 'Oferta de Delivery (Pagamento na Entrega — COD)',
      badge: 'CAMINHO IDEAL',
      note: 'Venda quase certa! Só use COD nas cidades com entrega grátis.',
      text: 'Coloco sua [Modelo] na rota de [Cidade] sem taxa e você só paga na entrega montada! ⚡\nQual seu endereço completo com ponto de referência?'
    },
    {
      id: 'sc-delivery-dados',
      stage: 'Fechamento Delivery',
      title: 'Coleta de Dados para Pedido / Recibo',
      badge: 'Obrigatório',
      note: 'Colete todos os campos + localização (pin) e envie no grupo operacional:',
      text: 'Show, [Nome]! Para reservar sua [Modelo] e gerar o recibo, me manda Nome, E-mail e Telefone.\nEnvia também o endereço + localização (pin) e se paga no PIX ou Cartão!'
    },
    {
      id: 'sc-delivery-interior',
      stage: 'Fechamento Delivery',
      title: 'Fechamento para Interior (Barco / Transportadora)',
      badge: 'Pgto Antecipado',
      note: 'Para Barcarena, Bragança, Salinópolis, Paragominas, Tabatinga, Manicoré, Oriximiná:',
      text: 'Enviamos sua [Modelo] para [Cidade] via barco/transportadora (pagamento antecipado + frete cliente).\nQual cor você prefere reservar para embarcarmos?'
    },
    {
      id: 'sc-loja-convite',
      stage: 'Agendamento Loja',
      title: 'Convite para Loja Física (Escolha Dupla)',
      badge: 'Prova Física',
      note: 'Nunca deixe o horário aberto! Use sempre escolha dupla (manhã ou tarde):',
      text: 'Nossa loja em [Cidade] fica na [Endereço] — pode vir testar sem compromisso!\nVocê prefere ir [Dia] de manhã (8h–12h) ou à tarde (14h–17h30)?'
    },
    {
      id: 'sc-loja-confirmacao',
      stage: 'Agendamento Loja',
      title: 'Confirmação de Visita + Lembrete',
      badge: 'Anti No-Show',
      note: 'Registre data e turno na aba Agendamentos do CRM e avise no grupo!',
      text: 'Combinado, [Nome]! Sua [Modelo] já está reservada para [Dia] à [Turno] para test-drive.\nNo dia pela manhã mandamos um lembrete automático, fechado?'
    },
    {
      id: 'sc-followup-24h',
      stage: 'Follow-up',
      title: 'Follow-up +24 Horas (Resgate)',
      badge: 'D+1',
      note: 'Enviar no dia seguinte para leads que visualizaram o catálogo:',
      text: 'Oi, [Nome]! Conseguiu ver o catálogo e o áudio das scooters de [Cidade]?\nFicou alguma dúvida sobre pagamento ou entrega?'
    },
    {
      id: 'sc-followup-48h',
      stage: 'Follow-up',
      title: 'Follow-up +48 Horas (Escassez)',
      badge: 'D+2',
      note: 'Ativa urgência com estoque enxuto a pronta entrega:',
      text: 'Olá, [Nome]! Restaram poucas unidades a pronta entrega em [Cidade] essa semana. ⚡\nAinda quer garantir a sua sem CNH e sem emplacamento?'
    },
    {
      id: 'sc-followup-pos',
      stage: 'Follow-up',
      title: 'Follow-up Pós-Visita / Estagnado',
      badge: 'Resgate',
      note: 'Ideal para quem simulou parcela ou visitou e disse que ia pensar:',
      text: 'Oi, [Nome]! Ainda estou segurando uma unidade da [Modelo] aqui em [Cidade].\nVamos agendar sua entrega essa semana?'
    },
    {
      id: 'sc-nf-dados',
      stage: 'Pós-Venda / NF',
      title: 'Coleta de Dados para Nota Fiscal',
      badge: 'NF por E-mail',
      note: 'A nota fiscal é enviada diretamente no e-mail do cliente:',
      text: 'Para emitirmos sua Nota Fiscal (vai no seu e-mail), me manda Nome completo, CPF e RG?\nConfirma também o endereço completo com CEP, por favor!'
    }
  ],

  trainingModules: [
    {
      id: 'mod-1',
      number: '01',
      title: 'Essência da Mundial, Autopropelidos & Personas',
      duration: '8 min',
      xp: 150,
      summary: 'Entenda nosso modelo de negócio, por que nossas scooters vendem tanto e exatamente para quem vendemos.',
      lessons: [
        {
          heading: 'Nossa Essência e Modelo de Negócio',
          body: 'A Mundial Mobilidade Elétrica é referência em mobilidade urbana econômica, prática e sem burocracia. Operamos com **importação direta / compras em atacado** e uma rede de **lojas parceiras estratégicas com estoque físico** em **Belém, Santarém, Manaus, Itaituba e Altamira** (somente PA e AM). A atração de clientes (Meta Ads) e o atendimento consultivo são 100% centralizados no nosso time comercial.'
        },
        {
          heading: 'Por que Zero Burocracia? (Regulamentação de Autopropelidos)',
          body: 'Todas as nossas scooters são 100% elétricas, silenciosas e enquadradas como **veículos autopropelidos** (potência de até **1.000W** e velocidade limitada a **32 km/h**). Isso significa **ZERO CNH, ZERO emplacamento e ZERO IPVA**. É exatamente por isso que não vendemos modelos de 3000W — acima de 1000W a lei exige placa e habilitação.'
        },
        {
          heading: 'As 2 Personas Campeãs de Conversão',
          body: '**1) A Mãe / Mulher Prática:** busca independência, leveza (~50 kg), cesta/baú para mochila dos filhos ou compras e agilidade sem depender de ônibus.\n**2) O Homem Focado em Economia:** busca eliminar completamente gastos com gasolina, troca de óleo, filtro, IPVA e transporte público, carregando na tomada por menos de R$ 1,50.'
        }
      ],
      checklist: [
        'Entendi que atuamos exclusivamente no Pará (PA) e Amazonas (AM)',
        'Sei explicar por que NÃO precisa de CNH nem emplacamento (autopropelido ≤1000W e ≤32 km/h)',
        'Sei adaptar minha abordagem entre a Persona Mulher/Mãe e o Homem focado em Economia'
      ]
    },
    {
      id: 'mod-2',
      number: '02',
      title: 'O Funil de 8 Etapas & Delivery (COD) vs Loja Física',
      duration: '10 min',
      xp: 200,
      summary: 'Domine a jornada completa do lead no WhatsApp até a comissão garantida — e por que o Delivery é o caminho de ouro.',
      lessons: [
        {
          heading: 'As 8 Etapas do Funil Mundial',
          body: '1. **Lead chega no WhatsApp** (via Meta Ads direto no CRM)\n2. **Assumir** (ação imediata e obrigatória)\n3. **Filtro de Estoque** (identificar cidade, selecionar a Loja no Card do Lead e checar estoque)\n4. **Abordagem 1 Clique** (Boas-vindas curta + Catálogo da cidade + Áudio 1 min)\n5. **Qualificação (MQL → SQL)** (identificar uso/orçamento → **Ligação Ativa** quando esquentar!)\n6. **Conversão: 6A Delivery (Ideal) ou 6B Loja Física (Alternativa)**\n7. **Recibo e Dados** (confirmar endereço/localização e pagamento)\n8. **Comissão** (card movido para Venda Realizada / Concluída no CRM).'
        },
        {
          heading: 'O Grande Objetivo: Agendar Entrega (Delivery COD)',
          body: '**Agendar Entrega (IDEAL):** Caminho de venda quase certa! Nas capitais e regiões metropolitanas atendidas, entregamos a moto montada na porta **sem taxa de entrega** e o cliente só paga na entrega (COD). Reduza o atrito pedindo logo o endereço!\n**Agendar Visita na Loja (ATENÇÃO):** Gera alto risco de procrastinação e furo (no-show). Use somente quando o cliente fizer muita questão de test-drive físico, sempre fechando data + turno (escolha dupla) e avisando no grupo.'
        },
        {
          heading: 'Classificação Correta: MQL, SQL, Cliente e Desqualificado',
          body: '• **MQL:** Demonstrou interesse no anúncio.\n• **SQL:** Mora em cidade atendida, entendeu valor/condição (PIX ou cartão) e está em negociação.\n• **Desqualificado:** Mora fora do PA/AM, busca apenas peças avulsas ou insiste em boleto/financiamento.'
        }
      ],
      checklist: [
        'Memorizei as 8 etapas do Funil Mundial do clique em Assumir até a Comissão',
        'Entendi por que devo sempre conduzir para Delivery (COD) antes de oferecer visita',
        'Sei diferenciar MQL, SQL e quando desqualificar rápido um lead (boleto, fora do PA/AM, só peças)'
      ]
    },
    {
      id: 'mod-3',
      number: '03',
      title: 'As 6 Regras de Ouro do CRM & Solução de Problemas',
      duration: '10 min',
      xp: 200,
      summary: 'Opere o CRM como um profissional de alta performance e saiba resolver na hora os imprevistos técnicos do dia a dia.',
      lessons: [
        {
          heading: 'As 6 Regras Inegociáveis do CRM',
          body: '1. **Regra do Clique Único:** Nunca responda sem clicar em **Assumir** (vincula o atendimento e a comissão a você).\n2. **Mensagens Curtas:** Máximo 2 a 3 linhas, sempre terminando com uma pergunta.\n3. **Postura Calma:** Clientes têm medo de golpe online — responda com didática.\n4. **Filtro de Estoque / Loja:** Selecione o **Negócio/Loja** no Card do Lead (`Motos Belém`, `Motos STM`, `Motos ITB`, `Scooters Manaus`) para liberar catálogo e localização!\n5. **Telefone Vende Mais:** Perguntou parcela, prazo ou entrega? **PARE DE DIGITAR E LIGUE!**\n6. **Funil Atualizado:** Mova o card sempre e preencha Produto de Interesse para prever sua comissão.'
        },
        {
          heading: 'Atalhos de 1 Clique (Ícone de Raio)',
          body: 'O **ícone de raio** armazena suas mensagens pré-aprovadas, catálogos, localização das lojas e biblioteca de áudios prontos (incluindo garantia e bateria). Use-o para responder em **segundos** e atender múltiplos clientes simultaneamente sem digitar textos repetitivos.'
        },
        {
          heading: 'Troubleshooting Real (Aprendido na Operação)',
          body: '• **Catálogo/localização não aparece:** Faltou selecionar a Loja no campo "Negócio" do Card do Lead.\n• **Não envia mensagem:** Se o lead for antigo (instância antiga `geral`), só a instância `geral3` envia; se for novo, saia e entre novamente no app ou avise Dant caso o WhatsApp tenha desconectado.\n• **Pipeline instável:** Monitore sempre a aba **Chat** para nunca deixar nenhum lead novo no vácuo!'
        }
      ],
      checklist: [
        'Sei que clicar em "Assumir" é o passo zero obrigatório antes de digitar',
        'Sei que devo selecionar o Negócio/Loja no Card do Lead para liberar o catálogo e a localização',
        'Sei que quando o cliente perguntar pagamento, entrega ou parcela devo LIGAR imediatamente'
      ]
    },
    {
      id: 'mod-4',
      number: '04',
      title: 'Arsenal Psicológico, Gatilhos & Contorno de Objeções',
      duration: '12 min',
      xp: 250,
      summary: 'Transforme dúvidas e medos em fechamentos usando os gatilhos mentais e scripts validados pelo time.',
      lessons: [
        {
          heading: 'Os 6 Gatilhos Mentais que Fecham Vendas',
          body: '• **Segurança (Prova Física):** Cite o endereço real da loja parceira na cidade.\n• **Economia Imediata:** "Quanto você gasta de gasolina/Uber por mês? Isso já paga a parcela!"\n• **Praticidade:** Leveza + baú/cesta + tomada comum.\n• **Escassez Verdadeira:** "Só tenho 2 unidades dessa cor a pronta entrega aqui em [Cidade] hoje."\n• **Prova Social & Autoridade:** "Importadores diretos, muitos clientes da região rodando todo dia."\n• **Compromisso (Escolha Dupla):** "Prefere receber amanhã de manhã ou à tarde?"'
        },
        {
          heading: 'Vacinas para as Objeções Mais Críticas',
          body: '• **Boleto / Financiamento:** Taxa de aprovação de apenas 5%. Encerre educadamente e foque nos qualificados.\n• **Cartão só vira dia X:** Sugira entrada no PIX + cartão, dividir em 2 cartões ou pré-reservar com follow-up agendado.\n• **Desconto à vista:** Margem máxima autorizada é **R$ 100** (apenas se pedir para fechar à vista). Nunca prometa mais sem autorização!\n• **Tempo de carregamento:** Nunca fale seco "6 a 8 horas" — diga "coloca para carregar à noite dormindo e acorda 100% pronta!"'
        },
        {
          heading: 'Cadência de Follow-up que Recupera Vendas',
          body: '• **+24h:** Resgate de dúvidas ("Conseguiu ver o catálogo e o áudio de ontem?").\n• **+48h:** Escassez de estoque ("Restaram poucas unidades a pronta entrega em [Cidade]").\n• **Pós-Visita / Estagnado:** Resgate de reserva ("Ainda estou segurando uma unidade para você, vamos fechar essa semana?").'
        }
      ],
      checklist: [
        'Domino o gatilho da Escolha Dupla e nunca deixo agendamento aberto',
        'Sei que o limite máximo de desconto à vista é R$ 100 (sem autorização extra)',
        'Sei aplicar a narrativa certa para carregamento, boleto, cartão virando e medo de golpe'
      ]
    },
    {
      id: 'mod-5',
      number: '05',
      title: 'Domínio Técnico, Logística Regional (PA/AM) & Garantia',
      duration: '12 min',
      xp: 250,
      summary: 'Responda com 100% de segurança qualquer dúvida técnica, de frete ou pós-venda sem precisar travar o atendimento.',
      lessons: [
        {
          heading: 'Ficha Técnica de Bolso (Tudo que o Cliente Pergunta)',
          body: '• **Potência / Velocidade:** 500W a 1000W | Máximo **32 km/h** (limite legal de autopropelido).\n• **Bateria:** **Chumbo / Grafeno** (NÃO lítio) | Autonomia ~**40 km** | Carregador **bivolt 110V/220V** | Custo < **R$ 1,50/carga**.\n• **Peso:** Scooter aro 14 pesa ~**50 kg** | Suporta **140 kg a 150 kg** (com garupa).\n• **Chuva & Lavagem:** **Resistente à água** (aguenta chuva normal), mas **NÃO à prova d’água** (proibido alagamento/submersão).\n• **Ladeiras:** Sobe ladeiras urbanas normais super bem (bom torque); evitar ladeiras muito íngremes com excesso de peso.\n• **Crianças:** Lei não exige CNH, mas uso por menores é responsabilidade exclusiva dos pais.'
        },
        {
          heading: 'Logística Regional PA & AM',
          body: '• **Frete GRÁTIS + Pagamento na Entrega (COD):** Belém, Ananindeua, Marituba, Benevides, Icoaraci, Jurunas, Manaus, Santarém, Belterra, Itaituba.\n• **Interior (Barco/Transportadora — Pagamento ANTECIPADO + Frete do Cliente):** Barcarena/Cabanos, Bragança, Salinópolis, Santo Antônio do Tauá, Paragominas, Oriximiná, Tabatinga, Manicoré.\n• **NÃO atendemos:** Anajás, Porto de Moz e qualquer cidade fora do Pará e Amazonas.'
        },
        {
          heading: 'Garantia de 90 Dias & Peças',
          body: 'Garantia de **90 dias** cobrindo **Motor, Módulo e Bateria** (itens sujeitos a defeito de fábrica). Carenagem, retrovisor e pneu furado não entram (mau uso/queda), mas temos **assistência técnica e peças de reposição** para nossos clientes! (Contato de peças/revenda: `93 99125-4652`).'
        }
      ],
      checklist: [
        'Sei a diferença entre resistente à água e à prova d’água (analogia do celular)',
        'Sei exatamente o que a garantia de 90 dias cobre (motor, módulo e bateria)',
        'Sei diferenciar cidades com entrega grátis (COD) das cidades de despacho (pagamento antecipado + frete)'
      ]
    },
    {
      id: 'mod-6',
      number: '06',
      title: 'Rotina de Alta Performance, Recibos & Comissões',
      duration: '8 min',
      xp: 200,
      summary: 'Garanta que nenhuma comissão fique para trás seguindo a disciplina diária da operação.',
      lessons: [
        {
          heading: 'Rotina Diária do Time Comercial',
          body: '• **08h00 (Brasília) — Daily Matinal:** Alinhamento do dia, foco em ligações e resgate de leads.\n• **Horário das Lojas:** Seg–Sex 08h–12h e 14h–17h40 (STM 17h30) | Sáb 08h–12h.\n• **17h30 (Brasília) — Checkpoint:** Reportar no grupo quantos leads atendidos, quantos agendamentos/visitas e quantas vendas fechadas.'
        },
        {
          heading: 'Garantindo sua Comissão (R$ 76 a R$ 161+ por venda)',
          body: '1. Clicou em **Assumir** no início.\n2. Selecionou **Loja/Cidade**, **Etapa** e **Produto de Interesse** no Card do Lead.\n3. Se Delivery: coletou Nome, E-mail, Telefone, Endereço + **Localização (pin)** e forma de pagamento, gerou o **Recibo** na aba Pedido/Logística e mandou no grupo operacional.\n4. Se Nota Fiscal solicitada: coletou **Nome, CPF, RG e Endereço** (NF enviada por e-mail).\n5. **Pagamento confirmado?** Moveu o card para **Venda Realizada / Concluída** — logística liberada e comissão garantida!'
        },
        {
          heading: 'Comunicação com a Logística',
          body: 'Sempre que um cliente **remarcar ou cancelar** uma visita ou entrega, avise imediatamente no grupo de agendamentos para o entregador/lojista não perder viagem (e sempre informe quem é o responsável no grupo quando o cliente estiver a caminho da loja!).'
        }
      ],
      checklist: [
        'Sei os horários da Daily (8h Brasília) e do Checkpoint (17h30 Brasília)',
        'Sei exatamente quais dados coletar para Entrega e quais dados coletar para Nota Fiscal',
        'Sei que mover o card para Venda Realizada após o pagamento é obrigatório para garantir minha comissão'
      ]
    }
  ],

  roleplayScenarios: [
    {
      id: 'rp-belem-cod',
      title: 'Cenário 1: Lead de Ananindeua com Medo de Golpe',
      subtitle: 'Quebre objeções de CNH, chuva e confiança e converta para Delivery (COD)!',
      difficulty: 'Iniciante',
      leadName: 'Carla Souza (Ananindeua - PA)',
      leadTag: 'Motos Belém',
      leadAvatar: 'CS',
      steps: [
        {
          customer: 'Oi, vi o anúncio da scooter elétrica! Moro em Ananindeua, qual o valor? Precisa de carteira pra dirigir?',
          context: 'Lead acabou de entrar na fila geral do CRM!',
          options: [
            {
              text: 'Responder direto um texto gigante de 15 linhas explicando todas as especificações técnicas e depois clicar em Assumir.',
              correct: false,
              points: 0,
              feedback: 'Erro duplo! Regra nº 1 do CRM: NUNCA responda sem clicar em "Assumir" primeiro (você perde o lead/comissão). E Regra nº 2: mensagens devem ter no máximo 2 a 3 linhas!'
            },
            {
              text: 'Clicar em "Assumir", selecionar "Motos Belém" no card, enviar Catálogo + Áudio 1 min (1 clique) e responder curto: "Olá Carla! Em Belém/Ananindeua nossos modelos partem de R$ 3.890, ZERO CNH e sem emplacamento! Você busca mais para trabalho ou dia a dia?"',
              correct: true,
              points: 35,
              feedback: 'Perfeito! Você aplicou a Regra do Clique Único (Assumir), selecionou a loja certa (Ananindeua usa catálogo de Belém), usou atalhos de 1 clique e terminou uma mensagem curta com pergunta de qualificação!'
            },
            {
              text: 'Dizer que não entregamos em Ananindeua porque nossa loja física fica apenas no centro de Belém.',
              correct: false,
              points: 0,
              feedback: 'Atenção à logística! Ananindeua, Marituba, Benevides e Icoaraci fazem parte da Região Metropolitana de Belém — entregamos lá COM FRETE GRÁTIS!'
            }
          ]
        },
        {
          customer: 'Adorei essa de R$ 3.890! É para levar meu filho na escola e ir ao mercado. Mas aqui chove muito… ela pode pegar chuva? E tenho medo de golpe comprando pela internet 😟',
          context: 'Persona identificada: Mãe Prática + Objeção de Chuva e Golpe!',
          options: [
            {
              text: 'Falar que é 100% à prova d’água, pode passar até em alagamento tranquilo, e pedir o PIX adiantado agora para liberar o frete.',
              correct: false,
              points: 0,
              feedback: 'PERIGO! Nunca diga "à prova d’água" (ela é RESISTENTE à água, não pode ficar submersa/alagamento). E em Ananindeua NÃO cobramos PIX adiantado: é pagamento na entrega (COD)!'
            },
            {
              text: 'Explicar com calma: "Ela é super leve e já vem com cesta para a mochila do seu filho! É resistente à água (pega chuva normal tranquilo, só não passar em alagamento). E zero risco de golpe: temos loja física em Belém e entregamos montada na sua porta em Ananindeua SEM TAXA — você só paga na entrega!"',
              correct: true,
              points: 35,
              feedback: 'Aula de vendas! Usou a Persona Mãe Prática (leve + cesta/mochila), explicou chuva com transparência (resistente à água) e matou o medo de golpe com Prova Física + Delivery COD sem taxa!'
            },
            {
              text: 'Dizer "Então melhor você vir na loja semana que vem ver pessoalmente, quando puder aparece lá".',
              correct: false,
              points: 10,
              feedback: 'Cuidado! Deixar agenda aberta e empurrar visita quando o cliente está pronto para Delivery gera alto risco de procrastinação e no-show.'
            }
          ]
        },
        {
          customer: 'Nossa, sério que só pago quando chegar montada aqui em casa? Quanto fica no cartão em 12x se eu der R$ 1.000 de entrada?',
          context: 'ALERTA VISUAL: A cliente perguntou de PARCELA e ENTREGA! (Lead Quente / SQL)',
          options: [
            {
              text: 'Ficar só digitando mensagens lentas por 20 minutos sem ligar, e chutar um valor sem calcular a taxa da maquininha.',
              correct: false,
              points: 0,
              feedback: 'Dois erros graves: 1) Perguntou parcela ou entrega = PARE DE DIGITAR E LIGUE! 2) Nunca chute parcela sem a taxa InfiniteTap (12,40% em 12x) e sempre informe que é no cartão de crédito.'
            },
            {
              text: 'Simular na calculadora (restante R$ 2.890 → 12x de R$ 274,92 no cartão), avisar que vai dar uma ligadinha rápida de 2 min para explicar a entrega, ligar para fechar o Delivery e coletar Nome, E-mail, Telefone, Endereço + Localização (pin)!',
              correct: true,
              points: 30,
              feedback: 'FECHAMENTO DE ELITE! Simulação exata (R$ 274,92), ligação ativa no momento certo, fechamento em Delivery COD e coleta completa dos dados + pin de localização para o recibo!'
            },
            {
              text: 'Responder que não aceitamos entrada, só parcelado inteiro, e oferecer boleto como alternativa.',
              correct: false,
              points: 0,
              feedback: 'Incorreto! Aceitamos entrada + cartão (passa o cartão primeiro e depois recebe a entrada) e NUNCA oferecemos boleto!'
            }
          ]
        }
      ]
    },
    {
      id: 'rp-desconto-rocha',
      title: 'Cenário 2: O Cliente Negociador ("Quero R$ 400 de Desconto!")',
      subtitle: 'Inspirado em um caso real da operação: segure a margem e feche a venda!',
      difficulty: 'Intermediário',
      leadName: 'Sr. Roberto (Belém - PA)',
      leadTag: 'Motos Belém',
      leadAvatar: 'SR',
      steps: [
        {
          customer: 'Bom dia! Quero uma moto elétrica para ir pro trabalho e parar de gastar gasolina. Essa YNG A16 de R$ 4.890 faz por R$ 4.500 à vista no PIX que eu fecho agora!',
          context: 'Persona: Homem focado em Economia. Pedido de desconto de R$ 390 (acima do limite!).',
          options: [
            {
              text: 'Fechar por R$ 4.500 na hora para não perder o cliente.',
              correct: false,
              points: 0,
              feedback: 'PROIBIDO! Nossa margem máxima autorizada à vista é de R$ 100 (R$ 4.790). Baixar para R$ 4.500 está fora de cogitação e compromete a operação!'
            },
            {
              text: 'Reforçar economia (zero gasolina/óleo/IPVA) e aplicar o limite autorizado com urgência: "Sr. Roberto, nosso preço já é direto de importação, 4.500 não consigo mesmo. Mas à vista no PIX consigo liberar o desconto máximo de R$ 100 — fica R$ 4.790 com entrega grátis montada! Consigo segurar essa condição até amanhã, vamos garantir?"',
              correct: true,
              points: 50,
              feedback: 'Brilhante! Segurou a margem exatamente como o Dant orientou no caso real (máx R$ 100 -> R$ 4.790), valorizou a economia real e aplicou gatilho de urgência!'
            },
            {
              text: 'Responder seco: "Não tem desconto nenhum, o preço é tabela."',
              correct: false,
              points: 15,
              feedback: 'Você perdeu uma cartada de fechamento! Para pagamento à vista, temos autonomia de até R$ 100 de desconto para converter o cliente.'
            }
          ]
        },
        {
          customer: 'Tá bom, R$ 4.790 eu até topo, mas só vou ter o dinheiro completo na sexta-feira ou então passo no cartão quando virar semana que vem. A bateria dura quanto tempo? E tem nota fiscal?',
          context: 'Cliente quase fechado! Precisa de segurança técnica + compromisso de data.',
          options: [
            {
              text: 'Explicar: "Autonomia média de 40 km por carga, carrega na tomada comum à noite por menos de R$ 1,50 e enviamos Nota Fiscal no seu e-mail! Se quiser já garantir hoje sem perder a cor, podemos dividir entre cartões ou entrada + cartão — ou prefere que eu já pré-reserve para sexta de manhã ou à tarde?"',
              correct: true,
              points: 50,
              feedback: 'MESTRE DO FECHAMENTO! Respondeu autonomia + carregamento + NF por e-mail, ofereceu alternativa de cartão e usou Escolha Dupla para travar compromisso + follow-up no CRM!'
            },
            {
              text: 'Falar que a bateria é de lítio, dura 120 km e não emitimos nota fiscal.',
              correct: false,
              points: 0,
              feedback: 'Incorreto! Todas as nossas baterias são de Chumbo/Grafeno (~40 km) e emitimos Nota Fiscal sim (enviada por e-mail mediante Nome, CPF, RG e Endereço)!'
            },
            {
              text: 'Deixar solto: "Beleza, quando tiver o dinheiro me chama aí."',
              correct: false,
              points: 10,
              feedback: 'Nunca deixe o lead solto! Mova para "Negociação em Aberto", crie compromisso e agende follow-up para sexta-feira.'
            }
          ]
        }
      ]
    },
    {
      id: 'rp-triagem-filtros',
      title: 'Cenário 3: Triagem Rápida (Boleto, 3000W e Cidades)',
      subtitle: 'Saiba responder com autoridade e proteger seu tempo de leads desqualificados.',
      difficulty: 'Intermediário',
      leadName: 'Marcos Lima (Vários Perfis)',
      leadTag: 'Triagem CRM',
      leadAvatar: 'ML',
      steps: [
        {
          customer: 'E aí, vocês parcelam no boleto? Ou fazem financiamento sem cartão? Quero uma de 3000W!',
          context: 'Duas bandeiras vermelhas imediatas: Boleto/Financiamento + 3000W.',
          options: [
            {
              text: 'Explicar com clareza e rapidez: "Marcos, trabalhamos apenas com autopropelidos até 1000W (justamente para você não precisar de CNH, placa nem IPVA!) e pagamento à vista (PIX) ou em até 12x no cartão de crédito — não fazemos boleto nem financiamento." Se não tiver interesse nessas condições, marcar como Desqualificado no CRM.',
              correct: true,
              points: 50,
              feedback: 'Execução cirúrgica! Explicou o porquê dos 1000W com autoridade, deixou clara a política de pagamento (zero boleto — aprovação de 5% só trava o time) e manteve o funil limpo!'
            },
            {
              text: 'Tentar convencer o cliente por 40 minutos a mandar documentos para tentar aprovar um boleto ou empréstimo pela loja.',
              correct: false,
              points: 0,
              feedback: 'Erro de processo! A Mundial NÃO faz empréstimo nem boleto. Perder tempo aqui reduz seu tempo com leads qualificados (SQL).'
            },
            {
              text: 'Ignorar a mensagem e deixar o cliente no vácuo sem responder.',
              correct: false,
              points: 0,
              feedback: 'Nunca deixe um lead no vácuo! Responda educadamente, qualifique ou desqualifique e mantenha o CRM organizado.'
            }
          ]
        },
        {
          customer: 'Entendi! Na verdade vou comprar no PIX pra minha mãe, mas ela mora em Barcarena (PA). Vocês entregam lá ou tem que pagar na entrega?',
          context: 'Atenção à regra logística de interior do Pará (Barcarena)!',
          options: [
            {
              text: 'Dizer que entregamos grátis na casa dela em Barcarena e ela só paga na entrega (COD).',
              correct: false,
              points: 0,
              feedback: 'Cuidado! Barcarena é interior atendido via BARCO saindo de Belém — exige PAGAMENTO ANTECIPADO e frete por conta do cliente!'
            },
            {
              text: 'Confirmar a regra oficial: "Para Barcarena nós enviamos sim pelo barco saindo de nossa base em Belém! Nesse caso, como é envio de barco, o pagamento é antecipado (PIX ou cartão) e o frete fica por conta do cliente. Vou te mandar o catálogo de Belém para escolher a cor!"',
              correct: true,
              points: 50,
              feedback: '100% preciso! Você dominou a regra de Barcarena (catálogo Belém + barco + pagamento antecipado + frete cliente)!'
            },
            {
              text: 'Responder que não entregamos em Barcarena e encerrar a venda.',
              correct: false,
              points: 0,
              feedback: 'Você quase perdeu uma venda no PIX! Barcarena nós enviamos via barco (quem não entregamos é Anajás, Porto de Moz e fora do PA/AM).'
            }
          ]
        }
      ]
    },
    {
      id: 'rp-manaus-posvenda',
      title: 'Cenário 4: Operação Manaus + Dúvida de Garantia e Retirada',
      subtitle: 'Domine endereço de Manaus, oferta promocional, garantia de 90 dias e fechamento.',
      difficulty: 'Avançado',
      leadName: 'Fernanda Costa (Manaus - AM)',
      leadTag: 'Scooters Manaus',
      leadAvatar: 'FC',
      steps: [
        {
          customer: 'Oi! Sou de Manaus, vi a promoção de R$ 2.990! Onde fica a loja de vocês e que horas abre sábado? Quero saber também se tem garantia e se quebra o retrovisor vocês trocam na garantia.',
          context: 'Teste completo de Manaus + Horário + Política Oficial de Garantia!',
          options: [
            {
              text: 'Passar o endereço de Santarém (Av. Cuiabá) e dizer que a garantia é de 1 ano para todas as peças inclusive retrovisor e carenagem.',
              correct: false,
              points: 0,
              feedback: 'Erro grave! Av. Cuiabá é Santarém. E a garantia é de 90 dias SOMENTE para motor, módulo e bateria (retrovisor/carenagem não entram por risco de queda/mau uso).'
            },
            {
              text: 'Responder completo e transparente: "Nossa loja em Manaus fica na Av. Álvaro Maia, 2166 - Adrianópolis (Seg–Sex 8h–12h e 14h–17h40; Sábado 8h–12h). A garantia é de 90 dias para motor, módulo e bateria (itens estéticos como retrovisor não entram por mau uso, mas temos todas as peças de reposição e assistência técnica!). Prefere que a gente já entregue montada na sua casa sem taxa ou agendar sua visita sábado de manhã?"',
              correct: true,
              points: 50,
              feedback: 'EXCELENTE! Endereço exato de Manaus, horário perfeito, explicação oficial da garantia do Dant (90 dias motor/módulo/bateria + peças de reposição) e ainda fez ponte para Delivery com Escolha Dupla!'
            },
            {
              text: 'Dizer que não sabe o endereço porque não apareceu no sistema e deixar para depois.',
              correct: false,
              points: 0,
              feedback: 'Você sempre tem o endereço salvo aqui no sistema (Av. Álvaro Maia, 2166 - Adrianópolis) e no CRM basta selecionar "Scooters Manaus" no Card do Lead!'
            }
          ]
        },
        {
          customer: 'Vou querer entrega em casa mesmo! Vou dar R$ 300 de entrada no PIX e parcelar o resto dos R$ 2.990 em 12x no cartão. Como faço agora?',
          context: 'Fechamento real com entrada + 12x + passo final de comissão!',
          options: [
            {
              text: 'Calcular (restante R$ 2.690 → 12x de R$ 255,90 no cartão), explicar que no ato primeiro passa o cartão e depois recebe a entrada, coletar Nome, E-mail, Telefone, Endereço + Localização, gerar recibo no CRM/grupo operacional e, após pagamento confirmado, mover para "Venda Realizada"!',
              correct: true,
              points: 50,
              feedback: 'PERFEIÇÃO ABSOLUTA! Cálculo exato (12x R$ 255,90), ordem correta de cobrança (cartão → entrada), dados completos + pin, recibo emitido e card movido para Venda Realizada (comissão garantida)!'
            },
            {
              text: 'Pedir só o primeiro nome e o bairro e não mover o card no funil porque já avisou no WhatsApp.',
              correct: false,
              points: 0,
              feedback: 'Se você não preencher os dados completos + gerar recibo + mover o card para Venda Realizada no CRM, a logística trava e sua comissão NÃO é contabilizada!'
            }
          ]
        }
      ]
    }
  ],

  flashcards: [
    { q: 'Qual é a Regra nº 1 de Ouro do CRM antes de digitar qualquer mensagem?', a: 'Clicar em "Assumir"! O lead não é de ninguém até você clicar em Assumir — isso vincula o atendimento e garante sua comissão.' },
    { q: 'Qual a velocidade máxima e potência limite dos nossos autopropelidos?', a: 'Até 32 km/h e até 1.000W de potência. Acima disso, a lei exige CNH, emplacamento e IPVA.' },
    { q: 'O que a garantia de 90 dias cobre (e o que NÃO cobre)?', a: 'Cobre Motor, Módulo e Bateria (defeito de fábrica). NÃO cobre carenagem, retrovisor ou pneu (mau uso/queda), mas temos assistência e todas as peças de reposição.' },
    { q: 'Qual o custo médio de uma carga completa na conta de luz e a voltagem?', a: 'Menos de R$ 1,50 por carga! Carregador bivolt (110V/220V) na tomada comum de casa (6h a 8h — ideal carregar à noite dormindo).' },
    { q: 'Qual o limite máximo de desconto à vista autorizado para o vendedor?', a: 'Até R$ 100,00 (somente à vista e se o cliente pedir para fechar). Valores maiores exigem aprovação da gestão.' },
    { q: 'Aceitamos boleto, carnê ou financiamento bancário?', a: 'NÃO! Apenas à vista (PIX/dinheiro) ou Cartão de Crédito em até 12x (com taxa InfiniteTap). Boleto tem só 5% de aprovação e sobrecarrega o time.' },
    { q: 'Qual a taxa da máquina InfiniteTap (1 Dia Útil) em 10x e em 12x?', a: '10x = 11,06% | 12x = 12,40% (fórmula: Valor Restante ÷ (1 - taxa) ÷ parcelas).' },
    { q: 'Qual o endereço oficial da loja de Manaus (AM)?', a: 'Av. Álvaro Maia, 2166 - Adrianópolis, CEP 69057-035.' },
    { q: 'Qual o endereço oficial da loja de Santarém (PA)?', a: 'Av. Cuiabá, 1194 (ao lado do Hotel Universal) — Loja D’Kondo.' },
    { q: 'Qual o horário de funcionamento das lojas físicas?', a: 'Segunda a Sexta: 08h às 12h e 14h às 17h40 (Santarém até 17h30). Sábado: 08h às 12h. Domingo: fechado.' },
    { q: 'Quando o cliente pergunta sobre pagamento, prazo ou parcela, o que fazer?', a: 'PARE DE DIGITAR E LIGUE! Telefone transmite segurança e acelera drasticamente o fechamento.' },
    { q: 'Por que priorizamos Delivery (COD) em vez de Visita na Loja?', a: 'Delivery com pagamento na entrega é venda quase certa. Visita na loja tem alto risco de procrastinação e no-show.' },
    { q: 'Qual a regra correta sobre chuva e lavagem?', a: 'É RESISTENTE à água (suporta chuva normal e guardar na sombra), mas NÃO é à prova d’água (não pode ficar submersa nem passar em alagamento).' },
    { q: 'Trabalhamos com bateria de lítio? Por quê?', a: 'NÃO! Todas são Chumbo/Grafeno (~40 km de autonomia). Só uma bateria de lítio custaria o preço da scooter inteira.' },
    { q: 'Quais os 2 únicos estados onde a Mundial opera e entrega?', a: 'Pará (PA) e Amazonas (AM). Leads de outros estados (BA, GO, RR, etc.) devem ser desqualificados.' },
    { q: 'Como funciona entrega para Barcarena, Bragança, Salinópolis, Tabatinga e Manicoré?', a: 'Envio via barco ou transportadora com PAGAMENTO ANTECIPADO obrigatório e frete por conta do cliente.' },
    { q: 'Qual a ordem de cobrança quando o cliente paga entrada + cartão?', a: 'Primeiro passa o cartão de crédito, depois recebe a entrada — tudo no mesmo ato!' },
    { q: 'Quais dados são obrigatórios para emitir a Nota Fiscal (enviada por e-mail)?', a: 'Nome completo, CPF, RG e Endereço completo.' },
    { q: 'Quais os horários da Daily e do Checkpoint da equipe comercial?', a: 'Daily às 08h00 e Checkpoint às 17h30 (sempre no Horário de Brasília).' },
    { q: 'Qual a faixa média de comissão do vendedor por scooter vendida?', a: 'De R$ 76 a R$ 161+ por venda concluída (card movido para Venda Realizada após pagamento confirmado).' }
  ],

  quizQuestions: [
    {
      q: 'Qual deve ser a PRIMEIRA ação obrigatória do vendedor assim que um lead novo chega na fila do CRM?',
      options: [
        'Mandar um texto longo apresentando a história da empresa',
        'Clicar no botão "Assumir" para vincular o lead e a comissão ao seu usuário',
        'Pedir o CPF do cliente imediatamente',
        'Agendar uma visita para o sábado seguinte'
      ],
      correct: 1,
      explain: 'Regra de Ouro nº 1: o lead não é de ninguém até você clicar em "Assumir". Só após esse clique ele fica travado no seu usuário e a comissão passa a ser sua.'
    },
    {
      q: 'Por que o catálogo e a localização da loja às vezes não aparecem nos atalhos do CRM?',
      options: [
        'Porque o cliente não tem WhatsApp atualizado',
        'Porque o vendedor esqueceu de selecionar a Loja/Negócio no Card do Lead primeiro',
        'Porque só funciona no computador e nunca no celular',
        'Porque o catálogo só libera depois que o cliente faz um PIX'
      ],
      correct: 1,
      explain: 'No Card do Lead é obrigatório selecionar o Negócio/Loja (ex: Motos Belém, Motos STM, Motos ITB, Scooters Manaus) para que o catálogo e a localização corretos apareçam.'
    },
    {
      q: 'Qual o limite de potência e velocidade máxima dos autopropelidos da Mundial (isentos de CNH e emplacamento)?',
      options: [
        'Até 3000W e 60 km/h',
        'Até 2000W e 45 km/h',
        'Até 1000W e 32 km/h',
        'Até 350W e 20 km/h'
      ],
      correct: 2,
      explain: 'Pela legislação brasileira de autopropelidos, o limite é de até 1.000W e velocidade máxima de 32 km/h. Acima disso exige CNH, placa e IPVA.'
    },
    {
      q: 'Um cliente de Belém pergunta se pode pagar no boleto bancário. Qual a conduta correta?',
      options: [
        'Aceitar e gerar um carnê em 24x pela loja',
        'Desencorajar e informar que trabalhamos apenas à vista (PIX/dinheiro) ou cartão em até 12x; se insistir em boleto, desqualificar rápido',
        'Pedir para ele esperar 15 dias para análise de crédito da Mundial',
        'Prometer boleto com 50% de entrada'
      ],
      correct: 1,
      explain: 'Não trabalhamos com boleto/financiamento (a taxa de aprovação é de apenas 5% e sobrecarrega o time). Trabalhamos apenas à vista ou cartão de crédito em até 12x.'
    },
    {
      q: 'Entre "Agendar Visita na Loja" e "Agendar Entrega (Delivery COD)", qual é o grande objetivo de conversão da Mundial?',
      options: [
        'Sempre mandar todo cliente para a loja física',
        'Agendar Entrega (Delivery COD), pois é o caminho de venda quase certa e evita a procrastinação/no-show das visitas',
        'Nunca fazer entrega em domicílio',
        'Enviar o produto sem endereço para o cliente buscar no porto'
      ],
      correct: 1,
      explain: 'O Playbook de Alta Performance e o documento de Reunião deixam claro: Delivery COD é o caminho IDEAL. Visita presencial só quando o cliente faz muita questão de test-drive.'
    },
    {
      q: 'O que fazer imediatamente quando o cliente começar a perguntar sobre parcela, entrega ou prazo de pagamento?',
      options: [
        'Enviar 6 áudios de 3 minutos seguidos',
        'PARE DE DIGITAR E LIGUE! O telefone transmite segurança e acelera o fechamento',
        'Passar o cliente para outro vendedor',
        'Aguardar 24 horas para responder'
      ],
      correct: 1,
      explain: 'Regra de Ouro nº 5 (Alerta Visual do Playbook): Quando o cliente perguntar de pagamento ou entrega, PARE DE DIGITAR E LIGUE!'
    },
    {
      q: 'Qual o limite máximo de desconto que o vendedor pode conceder para pagamento À VISTA quando o cliente pedir para fechar?',
      options: [
        'R$ 500,00',
        '15% em qualquer modelo',
        'Até R$ 100,00',
        'R$ 300,00 sem precisar avisar ninguém'
      ],
      correct: 2,
      explain: 'Regra confirmada na operação real (Dant Prado): para fechamento à vista, o vendedor pode tirar até R$ 100,00. Acima disso é fora de cogitação sem aprovação.'
    },
    {
      q: 'Qual é a garantia oficial oferecida pela Mundial e quais peças ela cobre?',
      options: [
        '30 dias para pneus e retrovisores',
        '90 dias para Motor, Módulo e Bateria (itens sujeitos a defeito de fábrica)',
        '2 anos para carenagem e quedas',
        'Não oferecemos nenhuma garantia'
      ],
      correct: 1,
      explain: 'Garantia de 90 dias para Motor, Módulo e Bateria. Carenagem, retrovisor e pneu não entram por risco de mau uso/queda, mas temos assistência e peças de reposição.'
    },
    {
      q: 'Como devemos explicar corretamente para o cliente a questão de chuva e lavagem?',
      options: [
        'Dizer que é 100% à prova d’água e pode atravessar alagamento fundo',
        'Dizer que não pode ver nem uma gota de chuva nunca',
        'Explicar que é RESISTENTE à água (suporta chuva normal e guardar na sombra, igual celular), mas NÃO pode ficar submersa ou atravessar alagamentos',
        'Falar que não sabe responder'
      ],
      correct: 2,
      explain: 'Orientação oficial do Dant: usar a analogia do celular — resistente à água sim, submersa/alagamento não!'
    },
    {
      q: 'Qual o tipo de bateria usada nas scooters da Mundial e por que não vendemos com bateria de lítio?',
      options: [
        'Todas são de lítio e custam R$ 100',
        'Todas são de Chumbo/Grafeno (~40 km de autonomia); não trabalhamos com lítio porque só a bateria custaria o preço da scooter inteira',
        'Funcionam a gasolina e bateria juntas',
        'Usam pilha AA recarregável'
      ],
      correct: 1,
      explain: 'Todas as nossas scooters usam bateria de chumbo/grafeno, mantendo o ticket acessível com autonomia média de 40 km.'
    },
    {
      q: 'Um cliente de Ananindeua, Marituba ou Belterra quer receber em casa. Qual a regra de frete e pagamento?',
      options: [
        'Não entregamos em nenhuma dessas cidades',
        'Entrega GRÁTIS com pagamento no ato da entrega (COD)',
        'Frete de R$ 500 pago antecipadamente',
        'Só entregamos desmontada pelos Correios'
      ],
      correct: 1,
      explain: 'Ananindeua, Marituba, Benevides, Icoaraci (via Belém) e Belterra (via Santarém) possuem entrega GRÁTIS com pagamento na entrega!'
    },
    {
      q: 'Um cliente de Barcarena (PA) ou Tabatinga (AM) quer comprar. Qual é a regra logística correta?',
      options: [
        'Desqualificar porque não atendemos interior nenhum',
        'Entregar grátis na porta e receber depois',
        'Enviar via barco com PAGAMENTO ANTECIPADO obrigatório e frete por conta do cliente',
        'Mandar ir buscar em Goiânia'
      ],
      correct: 2,
      explain: 'Para cidades de interior atendidas por barco/transportadora (Barcarena, Bragança, Salinópolis, Paragominas, Tabatinga, Manicoré), o pagamento é antecipado e o frete é por conta do cliente.'
    },
    {
      q: 'Um lead de Salvador (BA) ou Goiânia (GO) chama no WhatsApp querendo comprar. O que você faz?',
      options: [
        'Envia o catálogo de Belém e fecha Delivery COD',
        'Informa que atuamos e entregamos somente no Pará (PA) e Amazonas (AM) e marca como Desqualificado',
        'Promete entrega amanhã por motoboy',
        'Pede os dados do cartão mesmo assim'
      ],
      correct: 1,
      explain: 'Só temos lojas e entregas no Pará (PA) e Amazonas (AM). Fora desses estados, desqualifique educadamente e rápido.'
    },
    {
      q: 'Qual o endereço oficial da loja de Manaus (AM) e o horário aos sábados?',
      options: [
        'Av. Cuiabá, 1194 — Sábado das 8h às 18h',
        'Av. Álvaro Maia, 2166 - Adrianópolis, CEP 69057-035 — Sábado das 08h às 12h',
        'Av. Paulista, 1000 — Domingo o dia todo',
        'Não temos endereço físico em Manaus'
      ],
      correct: 1,
      explain: 'Manaus: Av. Álvaro Maia, 2166 - Adrianópolis (69057-035). Todas as lojas funcionam sábado das 08h às 12h.'
    },
    {
      q: 'Quando o cliente opta por pagar uma ENTRADA + restante no CARTÃO DE CRÉDITO, qual a ordem correta da cobrança?',
      options: [
        'Recebe a entrada hoje e passa o cartão mês que vem',
        'Primeiro passa o cartão de crédito e depois recebe a entrada — tudo no mesmo ato',
        'Não aceitamos entrada com cartão',
        'Passa no boleto primeiro'
      ],
      correct: 1,
      explain: 'Regra explicada pelo Renner em áudio oficial: primeiro passa o cartão, depois recebe a entrada, tudo junto no ato!'
    },
    {
      q: 'Qual a melhor maneira de responder sobre o tempo de carregamento (6h a 8h) segundo a orientação comercial?',
      options: [
        'Dizer apenas: "Demora 8 horas, bem demorado"',
        'Criar narrativa prática: "Você coloca na tomada comum de casa à noite quando vai dormir (ou no trabalho) e pela manhã já está 100% pronta, gastando menos de R$ 1,50!"',
        'Mentir dizendo que carrega em 15 minutos',
        'Dizer que precisa de tomada industrial 380V'
      ],
      correct: 1,
      explain: 'Orientação do Renner: transforme o tempo de carga em praticidade diária (carregar dormindo/trabalhando) + baixo custo (< R$ 1,50) + tomada comum bivolt.'
    },
    {
      q: 'Um lead novo chega perguntando se vendemos apenas pneu furado ou peças avulsas. Como agir?',
      options: [
        'Manter como SQL quente no funil de motos',
        'Desqualificar no funil de vendas de scooters (peças são vendidas prioritariamente para clientes existentes; se precisar, direcionar para o contato de peças/parceiro)',
        'Prometer pneu grátis',
        'Abrir uma entrega COD de pneu sem consultar estoque'
      ],
      correct: 1,
      explain: 'Conforme o documento Objetivo da Reunião: leads que buscam apenas peças devem ser desqualificados (peças são reservadas para clientes existentes / contato 93 99125-4652).'
    },
    {
      q: 'Quais os horários da Daily Matinal e do Checkpoint de Fechamento da equipe comercial?',
      options: [
        '07h00 e 21h00 (horário local)',
        '08h00 (Daily) e 17h30 (Checkpoint) — Horário de Brasília',
        '10h00 e 14h00 — apenas às segundas-feiras',
        'Não existem reuniões diárias'
      ],
      correct: 1,
      explain: 'Daily às 08h00 e Checkpoint às 17h30 (ambos no Horário de Brasília), onde reportamos atendimentos, agendamentos e fechamentos.'
    }
  ],

  // =========================================================
  // ABA 1: "O CLIENTE TROUXE ESSA DÚVIDA, O QUE RESPONDER?"
  // Cada card possui Instrução Obrigatória (Trava de Leitura) + Mensagem Copiável
  // =========================================================
  doubtScripts: [
    {
      id: 'ds-cnh',
      category: 'Documentação & Lei',
      doubt: 'Precisa de CNH, IPVA ou emplacamento?',
      instruction: 'Acesse o Instagram da loja, copie o link do vídeo curto explicando que autopropelidos não precisam de CNH nem emplacamento e envie logo após este texto.',
      checkboxLabel: 'Li a instrução e já separei o vídeo curto do Instagram sobre CNH/emplacamento',
      shortcut: null,
      message: 'NÃO precisa de CNH, placa nem IPVA, [Nome] — é autopropelido até 1000W e 32 km/h! ⚡\nMandei um vídeo rápido explicando; você quer mais para trabalho ou dia a dia?'
    },
    {
      id: 'ds-carga',
      category: 'Energia & Bateria',
      doubt: 'Como carrega? Gasta muita energia na conta de luz?',
      instruction: 'Vá no Instagram da loja, pegue o link do Reels mostrando o carregamento na tomada comum de casa e envie junto com a mensagem. Nunca diga apenas seco "demora 8 horas" — conecte à rotina noturna!',
      checkboxLabel: 'Li a instrução e já separei o link do Reels carregando na tomada comum',
      shortcut: null,
      message: 'Carrega na tomada comum bivolt à noite dormindo e custa menos de R$ 1,50 a carga! 🔌\nVeja esse vídeo rápido mostrando — quantos km você roda por dia?'
    },
    {
      id: 'ds-entrega',
      category: 'Loja & Entrega',
      doubt: 'Vocês têm loja na minha cidade? Como funciona a entrega?',
      instruction: 'ANTES de responder, clique no atalho abaixo para conferir na aba "Consulta de Entrega" se a cidade do cliente tem Entrega Grátis (COD), Loja Parceira ou Envio por Barco/Transportadora (pagamento antecipado).',
      checkboxLabel: 'Consultei a cidade do cliente na aba Consulta de Entrega e confirmei a regra de frete/loja',
      shortcut: { view: 'delivery', label: '📍 Abrir Consulta de Entrega' },
      message: 'Em [Cidade] entregamos montada na sua casa (paga na entrega nas áreas diretas) ou na loja parceira ([Endereço])!\nQual seu bairro exato para eu confirmar o prazo para você?'
    },
    {
      id: 'ds-caro',
      category: 'Preço & Decisão',
      doubt: 'Achei caro / Vou pensar / Preciso falar com meu cônjuge',
      instruction: 'NÃO dê desconto de cara! Primeiro acesse o Instagram, separe o link de um vídeo de cliente recebendo a scooter na casa dele (prova social) e puxe o foco para a economia mensal vs. parcela. (Se fechar à vista depois, limite máximo autorizado: R$ 100).',
      checkboxLabel: 'Entendi que NÃO devo dar desconto de cara e já separei o vídeo de entrega/cliente no Instagram',
      shortcut: { view: 'sim', label: '🧮 Abrir Simulação com Entrada' },
      message: 'O que você gasta hoje de gasolina ou Uber já paga a parcela da [Modelo], [Nome]! ⚡\nOlha esse vídeo de entrega — quer que eu simule com uma entrada para aliviar a parcela?'
    },
    {
      id: 'ds-subida-garantia',
      category: 'Técnico & Garantia',
      doubt: 'Sobe ladeira? Qual a autonomia, peso e garantia?',
      instruction: 'Pegue no Instagram um vídeo real da scooter andando na rua (mostrando agilidade/garupa) para enviar logo após o texto. Deixe clara a garantia oficial: 90 dias para motor, módulo e bateria.',
      checkboxLabel: 'Li a instrução e já separei o vídeo real da scooter rodando na rua no Instagram',
      shortcut: null,
      message: 'Aguenta 140–150 kg, faz ~40 km, sobe ladeiras urbanas super bem e tem 90 dias de garantia (motor/módulo/bateria)!\nVeja esse vídeo dela rodando na rua — qual cor você curtiu mais?'
    },
    {
      id: 'ds-chuva',
      category: 'Técnico & Garantia',
      doubt: 'Pode pegar chuva? E para lavar, não dá problema?',
      instruction: 'Atenção à regra oficial do Dant: NUNCA diga "100% à prova d’água"! Diga sempre "RESISTENTE à água" usando a analogia do celular, deixando claro que não pode atravessar alagamento ou ficar submersa.',
      checkboxLabel: 'Confirmo que vou usar o termo "resistente à água" e orientar sobre não passar em alagamentos',
      shortcut: null,
      message: 'É resistente à água (pega chuva normal igual celular), só não passar em alagamento ou deixar submersa!\nFicou alguma dúvida ou já vemos a entrega em [Cidade]?'
    },
    {
      id: 'ds-boleto',
      category: 'Pagamento',
      doubt: 'Aceita boleto bancário, carnê ou financiamento?',
      instruction: 'NÃO perca tempo tentando aprovar boleto (aprovação é de apenas 5% e trava a equipe). Informe com clareza que aceitamos apenas PIX/dinheiro ou cartão de crédito em até 12x. Se não tiver cartão nem PIX, desqualifique rápido no CRM.',
      checkboxLabel: 'Li a instrução: nunca oferecer boleto/carnê e filtrar rápido se o lead não tiver cartão ou PIX',
      shortcut: null,
      message: 'Não fazemos boleto nem financiamento — só à vista (PIX) ou até 12x no cartão (pode dividir em 2 cartões).\nVocê prefere simular no cartão ou à vista, [Nome]?'
    },
    {
      id: 'ds-cartao-vira',
      category: 'Pagamento',
      doubt: 'Meu cartão só vira no dia X / Estou sem limite total agora',
      instruction: 'Ofereça dividir entre 2 cartões ou dar entrada no PIX + restante no cartão. Se realmente só puder na data X, mova o card para "Negociação em Aberto" e agende follow-up para 1 dia antes da virada!',
      checkboxLabel: 'Separei a opção de dividir cartões/entrada e vou agendar o lembrete no CRM se ficar para depois',
      shortcut: { view: 'sim', label: '🧮 Simular com Entrada' },
      message: 'Você pode dividir em 2 cartões ou dar entrada no PIX + cartão para garantir sua cor hoje!\nQuer tentar dividir agora ou prefere que eu pré-reserve para o dia da virada?'
    },
    {
      id: 'ds-litio-3000w',
      category: 'Técnico & Garantia',
      doubt: 'Tem bateria de lítio? Vocês têm modelo de 3000W?',
      instruction: 'Explique as duas escolhas como VANTAGENS para o cliente: 1) Chumbo/Grafeno mantém o preço acessível (só uma bateria de lítio custaria o preço da moto inteira); 2) Até 1000W isenta de CNH, placa e IPVA!',
      checkboxLabel: 'Entendi a justificativa técnica (Chumbo/Grafeno + limite legal 1000W) para responder com autoridade',
      shortcut: null,
      message: 'Usamos chumbo/grafeno (~40 km, preço acessível) e até 1000W justamente para não exigir CNH nem emplacamento!\nQuer ver as cores disponíveis da [Modelo] em [Cidade]?'
    }
  ],

  // =========================================================
  // ABA 2: CADÊNCIA DOS 7 FOLLOW-UPS (DIA 1 AO DIA 7 COM TRAVA)
  // =========================================================
  followUp7Days: [
    {
      day: 'Dia 1',
      timing: 'Mesmo dia (2h a 4h depois)',
      scenario: 'Cliente visualizou ou não respondeu hoje',
      instruction: 'Antes de mandar, confira no CRM se o cliente visualizou a simulação ou o catálogo enviado. Mantenha o tom leve e sem pressão.',
      checkboxLabel: 'Conferi no chat se o cliente visualizou o catálogo/simulação de hoje',
      shortcut: null,
      message: 'Oi, [Nome]! Conseguiu ver o catálogo e a simulação da [Modelo] que te enviei agora há pouco?\nFicou alguma dúvida que eu possa te ajudar?'
    },
    {
      day: 'Dia 2',
      timing: 'Dia seguinte (+24h)',
      scenario: 'Silêncio no dia seguinte',
      instruction: 'Acesse o Instagram da loja, copie o link de um VÍDEO do modelo em movimento/detalhes e prepare para enviar logo após este texto para reacender o desejo sem parecer cobrança.',
      checkboxLabel: 'Já peguei no Instagram o link do vídeo do modelo em movimento/detalhes',
      shortcut: null,
      message: 'Olá, [Nome]! Separei esse vídeo rápido da [Modelo] na prática (LED, painel digital e baú). ⚡\nDá uma olhadinha — qual cor você curtiu mais?'
    },
    {
      day: 'Dia 3',
      timing: '3º dia (+48h)',
      scenario: 'Sem retorno após o vídeo do modelo',
      instruction: 'Separe no Instagram o print ou link de um VÍDEO DE ENTREGA ou DEPOIMENTO DE CLIENTE da região para gerar prova social e quebrar medo de compra online.',
      checkboxLabel: 'Já separei o vídeo de entrega ou depoimento de cliente no Instagram',
      shortcut: null,
      message: 'Oi, [Nome]! Olha essa entrega que acabamos de fazer aqui na região — pessoal economizando muito! 🛵\nEm [Cidade] temos operação local; o que você achou?'
    },
    {
      day: 'Dia 4',
      timing: '4º dia',
      scenario: 'Ainda sem resposta (possível trava financeira)',
      instruction: 'Revise a SIMULAÇÃO feita anteriormente (valor da entrada e parcela no cartão). Se precisar montar uma parcela menor com entrada, abra a aba Simulação antes de enviar.',
      checkboxLabel: 'Revisei a simulação anterior (entrada e parcela) antes de enviar',
      shortcut: { view: 'sim', label: '🧮 Revisar na Simulação' },
      message: 'Oi, [Nome]! Só a economia de gasolina ou Uber por mês já paga a parcela da [Modelo] ([Valor] ou 12x)! 💡\nQuer que eu simule com uma entrada para caber no seu bolso?'
    },
    {
      day: 'Dia 5',
      timing: '5º dia',
      scenario: 'Lead esfriando',
      instruction: 'Acesse o Instagram e pegue um VÍDEO CURTO DE BENEFÍCIO PRÁTICO (carregamento na tomada comum por menos de R$ 1,50 ou explicando zero CNH/IPVA) para enviar junto.',
      checkboxLabel: 'Já peguei no Instagram o vídeo curto de benefício prático (tomada comum ou zero CNH)',
      shortcut: null,
      message: 'Olá, [Nome]! Olha esse vídeo de 30s carregando na tomada comum (menos de R$ 1,50 e zero CNH)! 🔌\nPrefere receber montada em casa ou conhecer a loja em [Cidade]?'
    },
    {
      day: 'Dia 6',
      timing: '6º dia',
      scenario: 'Quase perdendo o lead (gatilho de urgência leve)',
      instruction: 'Cheque a disponibilidade de cor/modelo e a agenda de entrega para a cidade do cliente na aba "Consulta de Entrega" antes de acionar a urgência verdadeira.',
      checkboxLabel: 'Verifiquei disponibilidade e regra de entrega da cidade na aba Consulta de Entrega',
      shortcut: { view: 'delivery', label: '📍 Checar Consulta de Entrega' },
      message: 'Oi, [Nome]! Restam poucas unidades da [Modelo] a pronta entrega para a rota de [Cidade] essa semana. ⚡\nAinda tem interesse em reservar sua cor preferida?'
    },
    {
      day: 'Dia 7',
      timing: '7º dia (Último contato)',
      scenario: 'Encerramento elegante (alta taxa de resposta!)',
      instruction: 'AÇÃO FINAL NO CRM: Se o cliente não responder após esta mensagem, marque o card no CRM como "Follow-up finalizado / Perdido" para manter seu funil limpo e organizado.',
      checkboxLabel: 'Entendi: vou marcar no CRM como "Follow-up finalizado" se não houver retorno',
      shortcut: null,
      message: 'Oi, [Nome]! Não quero te incomodar, então vou encerrar seu atendimento por aqui hoje.\nQuando decidir economizar com sua elétrica em [Cidade], é só me chamar! ⚡'
    }
  ],

  // =========================================================
  // MONTADOR DE RESPOSTAS MULTI-DÚVIDAS (BLOCOS COMBINÁVEIS — MÁX 2 LINHAS)
  // =========================================================
  responseBuilderTopics: [
    {
      id: 'rb-cnh',
      label: 'CNH / IPVA / Emplacamento',
      mediaInstruction: 'Anexe o vídeo curto do Instagram explicando a regra de autopropelidos (sem CNH/placa).',
      snippet: 'não precisa de CNH, placa nem IPVA (até 1000W / 32 km/h)'
    },
    {
      id: 'rb-autonomia',
      label: 'Autonomia (40 km)',
      mediaInstruction: 'Se o cliente rodar todo dia, pergunte quantos km faz no trajeto diário.',
      snippet: 'faz ~40 km por carga (bateria chumbo/grafeno)'
    },
    {
      id: 'rb-carga',
      label: 'Tempo de Carga & Conta de Luz',
      mediaInstruction: 'Pegue no Instagram o Reels mostrando o carregamento na tomada comum de casa.',
      snippet: 'carrega na tomada comum bivolt (< R$ 1,50/carga)'
    },
    {
      id: 'rb-garantia',
      label: 'Garantia (90 dias) & Peças',
      mediaInstruction: 'Reforce que retrovisor/carenagem não entram por queda, mas temos todas as peças.',
      snippet: 'tem 90 dias de garantia (motor/módulo/bateria) e peças locais'
    },
    {
      id: 'rb-parcelamento',
      label: 'Parcelamento / Pagamento',
      mediaInstruction: 'Se ele pedir parcela, LEMBRE-SE: pare de digitar e LIGUE para fechar! (Nunca oferecer boleto).',
      snippet: 'paga à vista (PIX) ou em até 12x no cartão (com ou sem entrada)'
    },
    {
      id: 'rb-chuva',
      label: 'Chuva & Lavagem',
      mediaInstruction: 'Use sempre "resistente à água" (nunca "à prova d’água").',
      snippet: 'é resistente à água (só evitar alagamentos/submersão)'
    },
    {
      id: 'rb-ladeira',
      label: 'Ladeira & Peso (140–150 kg)',
      mediaInstruction: 'Envie vídeo real do Instagram mostrando a scooter andando na rua.',
      snippet: 'suporta 140–150 kg e sobe ladeiras urbanas super bem'
    },
    {
      id: 'rb-entrega',
      label: 'Entrega / Loja Física',
      mediaInstruction: 'Confira a cidade na aba "Consulta de Entrega" antes de enviar!',
      snippet: 'tem entrega montada ou loja parceira em [Cidade]'
    }
  ],

  // =========================================================
  // TRILHA GUIADA DE PRIMEIRO ACESSO (6 PASSOS COM ACOMPANHAMENTO)
  // =========================================================
  guidedOnboardingSteps: [
    {
      step: 1,
      title: 'Como Vendemos na Mundial',
      subtitle: 'Entenda o fluxo completo do anúncio até sua comissão garantida.',
      duration: '2 min',
      cards: [
        {
          heading: '1. O Lead chega via Anúncio (Meta Ads)',
          text: 'O cliente vê nosso anúncio no Instagram/Facebook e cai direto na fila geral do WhatsApp no CRM.'
        },
        {
          heading: '2. Regra nº 1: Clique em "Assumir"',
          text: 'O lead não é de ninguém até você clicar em **Assumir**. Só depois desse clique o atendimento trava no seu usuário e a comissão (R$ 76 a R$ 161+ por venda) passa a ser sua!'
        },
        {
          heading: '3. Selecione a Loja & Dispare em 1 Clique',
          text: 'Escolha o **Negócio/Loja** no Card do Lead (`Motos Belém`, `Scooters Manaus`, `Motos STM`, `Motos ITB`) — só assim o catálogo e o endereço aparecem no ícone de raio.'
        },
        {
          heading: '4. Qualifique, Simule e Feche',
          text: 'Descubra o uso do cliente, conduza para **Delivery (COD)** ou visita agendada, gere o recibo e mova para **Venda Realizada** após o pagamento!'
        }
      ],
      check: {
        question: 'Check rápido: Qual deve ser sua PRIMEIRA ação obrigatória no CRM assim que um lead novo chega?',
        options: [
          'Mandar um texto longo de 10 linhas explicando a empresa',
          'Clicar em "Assumir" para vincular o atendimento e sua comissão, e selecionar a Loja no card',
          'Pedir o CPF e o endereço antes mesmo de dar oi'
        ],
        correct: 1,
        successMsg: 'Exato! Clicou em Assumir + selecionou a Loja = comissão protegida e catálogo liberado!',
        errorMsg: 'Atenção: nunca responda antes de clicar em "Assumir" (você pode perder o lead e a comissão)!'
      }
    },
    {
      step: 2,
      title: 'Argumentos de Ouro & Personas',
      subtitle: 'O que faz o cliente querer comprar hoje mesmo.',
      duration: '2 min',
      cards: [
        {
          heading: '🚫 Zero Burocracia (Autopropelido)',
          text: '**NÃO precisa de CNH, NÃO precisa emplacar e NÃO paga IPVA!** Nossos modelos seguem a lei de autopropelidos: até **1.000W** e **32 km/h**.'
        },
        {
          heading: '🔌 Tomada Comum (< R$ 1,50/carga)',
          text: 'Carregador **bivolt (110V/220V)** igual celular. Dica de ouro: diga que o cliente coloca à noite dormindo e acorda com ela 100% pronta (~40 km de autonomia)!'
        },
        {
          heading: '👩 Persona 1 — Mãe / Mulher Prática',
          text: 'Foque em **leveza (~50 kg)**, **cesta/baú** para mochila dos filhos e compras, e independência total sem depender de ônibus ou Uber.'
        },
        {
          heading: '👨 Persona 2 — Homem Focado em Economia',
          text: 'Foque em **zerar gasolina, troca de óleo, filtro e IPVA** — a economia mensal sozinha já paga a parcela da scooter!'
        }
      ],
      check: {
        question: 'Check rápido: Por que NÃO vendemos modelos de 3000W e qual a melhor forma de falar do carregamento?',
        options: [
          'Porque acima de 1000W/32 km/h a lei exige CNH e placa; e no carregamento falamos que carrega à noite na tomada comum gastando menos de R$ 1,50',
          'Porque 3000W não existe e a scooter carrega em 10 minutos na tomada 380V',
          'Porque todas exigem CNH categoria A mesmo sendo elétricas'
        ],
        correct: 0,
        successMsg: 'Perfeito! Você já domina o principal diferencial competitivo da Mundial!',
        errorMsg: 'Lembre-se: até 1000W e 32 km/h = isento de CNH e placa. Carrega na tomada comum bivolt à noite (< R$ 1,50)!'
      }
    },
    {
      step: 3,
      title: 'Delivery (COD) vs. Loja Parceira & Cidades',
      subtitle: 'Onde entregamos grátis, onde enviamos de barco e como fechar.',
      duration: '2 min',
      cards: [
        {
          heading: '🚚 Prioridade Máxima: Delivery (COD)',
          text: 'Entrega em domicílio = **venda quase certa**! Nas capitais e regiões diretas (**Belém, Ananindeua, Marituba, Benevides, Icoaraci, Manaus, Santarém, Belterra, Itaituba**) entregamos **GRÁTIS e montada** e o cliente só paga na entrega!'
        },
        {
          heading: '⛵ Interior do PA e AM (Barco / Transportadora)',
          text: 'Para cidades como **Barcarena, Bragança, Salinópolis, Paragominas, Oriximiná, Tabatinga e Manicoré**, enviamos via barco/transportadora com **PAGAMENTO ANTECIPADO** e frete por conta do cliente.'
        },
        {
          heading: '🛑 Fora do PA e AM = Desqualificar',
          text: 'Atuamos **SOMENTE no Pará (PA) e Amazonas (AM)**. Leads de outros estados (BA, GO, RR, etc.) devem ser encerrados e desqualificados rápido.'
        },
        {
          heading: '🏪 Visita na Loja (Só se fizer questão)',
          text: 'Tem maior risco de furo (no-show). Se agendar, use **Escolha Dupla** (*"amanhã de manhã ou à tarde?"*). Horário: Seg–Sex 8h–12h e 14h–17h40 (STM 17h30) | Sáb 8h–12h.'
        }
      ],
      check: {
        question: 'Check rápido: Um cliente de Barcarena (PA) quer entrega grátis pagando só na hora que chegar. O que responder?',
        options: [
          'Confirmar entrega grátis e pagamento só na entrega (COD)',
          'Explicar que para Barcarena enviamos pelo barco saindo de Belém, com pagamento ANTECIPADO e frete por conta do cliente',
          'Dizer que não atendemos nenhuma cidade do Pará'
        ],
        correct: 1,
        successMsg: 'Na mosca! Capitais/RM = Grátis COD. Interior de barco/transportadora (como Barcarena) = Pagamento Antecipado + frete cliente!',
        errorMsg: 'Cuidado! Só capitais e regiões metropolitanas têm entrega grátis COD. Barcarena vai de barco com pagamento antecipado!'
      }
    },
    {
      step: 4,
      title: 'Pagamentos, Simulação & Descontos',
      subtitle: 'Regras financeiras para nunca perder margem nem tempo.',
      duration: '2 min',
      cards: [
        {
          heading: '💳 Somente PIX/Dinheiro ou Cartão até 12x',
          text: 'Aceitamos à vista ou **Cartão de Crédito em até 12x** (InfiniteTap 1 Dia Útil: 10x = 11,06% | 12x = 12,40%). Sempre deixe claro que as parcelas são **no cartão de crédito**!'
        },
        {
          heading: '🚫 ZERO Boleto, Carnê ou Financiamento',
          text: 'A aprovação no boleto é de apenas 5% e trava a equipe. Se o lead insistir em boleto sem cartão/PIX, encerre educadamente e desqualifique rápido!'
        },
        {
          heading: '🔄 Entrada + Cartão ou 2 Cartões',
          text: 'O cliente pode dar qualquer entrada no PIX e parcelar o restante (ou dividir em 2 cartões). **Ordem no ato:** primeiro passa o cartão, depois recebe a entrada!'
        },
        {
          heading: '💰 Limite de Desconto à Vista: R$ 100',
          text: 'Nunca dê desconto de cara! Somente se o cliente pedir para fechar **à vista**, você tem autonomia de tirar no máximo **R$ 100,00**.'
        }
      ],
      check: {
        question: 'Check rápido: O cliente pediu boleto bancário ou R$ 400 de desconto à vista. Qual a conduta certa?',
        options: [
          'Aprovar o boleto em 24x e dar os R$ 400 de desconto',
          'Informar que não trabalhamos com boleto (só PIX ou cartão até 12x) e segurar o desconto à vista no limite máximo autorizado de R$ 100',
          'Ignorar o cliente sem responder'
        ],
        correct: 1,
        successMsg: 'Excelente! Protegeu a margem (máx R$ 100 à vista) e aplicou o filtro de zero boleto!',
        errorMsg: 'Lembre-se: ZERO boleto/financiamento e desconto máximo autorizado à vista é de R$ 100!'
      }
    },
    {
      step: 5,
      title: 'Domínio Técnico & Garantia de 90 Dias',
      subtitle: 'Responda com transparência para evitar problemas no pós-venda.',
      duration: '2 min',
      cards: [
        {
          heading: '🌧️ Chuva: "Resistente à água" (NUNCA à prova d’água!)',
          text: 'Use a analogia do celular: pegar chuva normal e guardar na sombra não dá problema, mas **NÃO pode passar em alagamento nem ficar submersa**.'
        },
        {
          heading: '🔋 Bateria Chumbo/Grafeno (NÃO Lítio)',
          text: 'Todas são **Chumbo/Grafeno** (~40 km). Não vendemos lítio porque só uma bateria de lítio custaria o preço da scooter inteira.'
        },
        {
          heading: '⚖️ Peso & Ladeiras',
          text: 'A scooter pesa ~50 kg, suporta **140 a 150 kg** com garupa e sobe ladeiras urbanas normais muito bem pelo torque elétrico (evitar ladeiras muito íngremes com excesso de peso).'
        },
        {
          heading: '🛡️ Garantia Oficial de 90 Dias',
          text: 'Cobre **Motor, Módulo e Bateria** (defeito de fábrica). **Retrovisor, carenagem e pneu furado NÃO entram** (mau uso/queda), mas temos assistência e todas as peças de reposição!'
        }
      ],
      check: {
        question: 'Check rápido: O que a garantia de 90 dias cobre e como devemos falar sobre chuva?',
        options: [
          'Cobre motor, módulo e bateria (defeito de fábrica); sobre chuva, dizemos que é RESISTENTE à água (não pode alagamento/submersão)',
          'Cobre retrovisor e quedas por 1 ano; e dizemos que é 100% à prova d’água podendo atravessar enchente',
          'Não oferecemos garantia e não pode ver nem garoa'
        ],
        correct: 0,
        successMsg: 'Perfeito! Transparência técnica gera confiança e evita dores de cabeça no pós-venda!',
        errorMsg: 'Atenção: Garantia = 90 dias para Motor, Módulo e Bateria. Chuva = RESISTENTE à água (proibido alagamento).'
      }
    },
    {
      step: 6,
      title: 'Padrão de Mensagens, Trava de Leitura & Rotina',
      subtitle: 'Último passo para dominar a operação diária de alta performance!',
      duration: '2 min',
      cards: [
        {
          heading: '✂️ Regra das 2 Linhas + Pergunta',
          text: 'Textos longos assustam! Toda mensagem no WhatsApp deve ter no **máximo 2 linhas** e terminar sempre com uma **pergunta** conduzindo o cliente.'
        },
        {
          heading: '📞 Perguntou Parcela ou Entrega? LIGUE!',
          text: 'Quando o lead esquentar (perguntar parcela, entrada, prazo ou entrega), **PARE DE DIGITAR E LIGUE** — o telefone transmite segurança e fecha muito mais rápido!'
        },
        {
          heading: '🔒 Use Sempre a Trava de Leitura nos Scripts',
          text: 'Na aba **Scripts & Follow-ups**, leia a caixa de instrução (separe o vídeo no Instagram / confira a entrega), marque o checkbox e só então copie a mensagem limpa!'
        },
        {
          heading: '⏰ Rotina & Suporte da Equipe',
          text: '**Daily às 08h00** e **Checkpoint às 17h30** (Horário de Brasília). Dúvidas de estoque/entregas: **@Dant** · CRM/processo: **@Renner**. Nota Fiscal: coletar Nome, CPF, RG e Endereço (vai por e-mail).'
        }
      ],
      check: {
        question: 'Check final: Qual é o tamanho máximo dos scripts no WhatsApp e o que fazer quando o cliente perguntar de parcela/entrega?',
        options: [
          'Máximo 10 linhas e esperar o dia seguinte para responder',
          'Máximo 2 linhas sempre terminando com pergunta — e quando perguntar parcela/entrega, PARAR DE DIGITAR E LIGAR!',
          'Copiar a instrução junto com a mensagem para o cliente ler'
        ],
        correct: 1,
        successMsg: 'Sensacional! Você completou todos os 6 passos — clique abaixo para receber seu Card de Conclusão! 🎉',
        errorMsg: 'Revise: mensagens de no máximo 2 linhas + pergunta, e lead perguntou parcela/entrega = LIGUE!'
      }
    }
  ]
};
