const studyVisuals = {
  flooded: ['Da terra firme à água', 'uma escada que desce até um rio', [
    ['🌳', 'Terra firme', 'Áreas mais altas, sem inundações regulares.'],
    ['🌊', 'Várzea', 'Inundada periodicamente pelas cheias.'],
    ['💧', 'Igapó', 'Inundação prolongada e vegetação adaptada.']
  ]],
  cycle: ['O caminho da umidade', 'uma árvore que sopra nuvens para longe', [
    ['🌿', '1 · Evapotranspiração', 'A água evapora e a vegetação transpira.'],
    ['☁️', '2 · Transporte', 'Os ventos carregam vapor nos rios voadores.'],
    ['🌧️', '3 · Chuva', 'A umidade contribui para chuvas em outras regiões.']
  ]],
  northeast: ['Do litoral ao oeste · esquema das sub-regiões', 'quatro janelas que mostram paisagens diferentes', [
    ['🌊', 'Zona da Mata', 'Faixa litorânea, mais úmida.'],
    ['🌾', 'Agreste', 'Transição entre Zona da Mata e Sertão.'],
    ['🌵', 'Sertão', 'Clima semiárido e presença da Caatinga.'],
    ['🌴', 'Meio-Norte', 'Transição para a Amazônia, com Mata dos Cocais.']
  ]],
  river: ['Rio São Francisco · usos da água', 'um rio com canais que chegam a cidades e lavouras', [
    ['⛰️', 'Nascente', 'Serra da Canastra, em Minas Gerais.'],
    ['🚰', 'Abastecimento', 'Água para a população.'],
    ['🌱', 'Irrigação', 'Água para lavouras, inclusive no semiárido.'],
    ['⚡', 'Energia', 'Usinas hidrelétricas aproveitam o rio.']
  ]],
  basins: ['Quatro grandes bacias do Centro-Oeste', 'quatro canais que recebem água de diferentes rios', [
    ['🌳', 'Amazônica', 'Rios do norte da região drenam para a Amazônia.'],
    ['🏞️', 'Tocantins-Araguaia', 'Tocantins e Araguaia estruturam a drenagem.'],
    ['🐟', 'Paraguai', 'O rio Paraguai drena o Pantanal.'],
    ['⚡', 'Paraná', 'Rios como o Paranaíba integram essa bacia.']
  ]],
  climate: ['Estações e paisagens do Centro-Oeste', 'uma janela que alterna chuva e seca', [
    ['🌧️', 'Estação chuvosa', 'No clima tropical, as chuvas se concentram no verão.'],
    ['☀️', 'Estação seca', 'No inverno, as chuvas diminuem.'],
    ['🌱', 'Cerrado', 'Muitas espécies têm raízes profundas e cascas grossas.']
  ]],
  northTerritories: ['Três recortes da Amazônia e do Norte', 'três molduras com limites diferentes', [
    ['🧭', 'Região Norte', 'Recorte regional de sete estados brasileiros.'],
    ['📋', 'Amazônia Legal', 'Recorte brasileiro para planejamento regional. Inclui partes de fora da Região Norte.'],
    ['🌎', 'Amazônia Internacional', 'Recorte que atravessa fronteiras de países sul-americanos.']
  ]],
  litter: ['Serapilheira · nutrientes em circulação', 'um tapete de folhas no chão da floresta', [
    ['🍂', '1 · Queda', 'Folhas e galhos se acumulam no solo.'],
    ['🍄', '2 · Decomposição', 'Fungos e outros organismos decompõem o material.'],
    ['🌱', '3 · Reaproveitamento', 'As plantas voltam a absorver nutrientes.']
  ]],
  borborema: ['Planalto da Borborema e umidade', 'uma rampa que obriga o ar úmido a subir', [
    ['🌊', 'Litoral', 'Ventos que vêm do oceano transportam umidade.'],
    ['⛰️', 'Encosta', 'O ar sobe e esfria, favorecendo chuva no lado voltado para o oceano.'],
    ['🌤️', 'Interior', 'A umidade que chega ao outro lado pode ser menor.']
  ]],
  brasilia: ['Povoamento e construção de Brasília', 'uma estrada que leva a um canteiro de obras', [
    ['🧭', 'Interiorização', 'A transferência da capital estimulou a integração territorial.'],
    ['👷', 'Candangos', 'Trabalhadores migrantes participaram da construção.'],
    ['🏙️', 'Urbanização', 'A capital e seu entorno atraíram população e atividades.']
  ]],
  floods: ['Pulso de inundação no Pantanal', 'uma planície em que o rio muda de largura', [
    ['🌧️', 'Cheia', 'A água se espalha pelas áreas baixas e inunda a planície.'],
    ['🐟', 'Ambientes conectados', 'Rios e áreas inundadas se conectam e sustentam diversos habitats.'],
    ['☀️', 'Vazante', 'As águas baixam e parte do terreno volta a ficar exposta.']
  ]],
  ethics: ['Lei, moral e ética', 'três livros abertos na mesma mesa', [
    ['📜', 'Lei', 'Normas jurídicas de uma sociedade.'],
    ['🤝', 'Moral', 'Costumes, valores e normas de convivência.'],
    ['💭', 'Ética', 'Reflexão sobre como agir e por quê.']
  ]],
  cave: ['A alegoria da caverna', 'uma lanterna voltada para a saída da caverna', [
    ['🕯️', 'Sombras', 'Os prisioneiros tomam aparências pela realidade.'],
    ['🚶', 'Saída', 'A mudança de perspectiva exige esforço.'],
    ['☀️', 'Luz', 'O conhecimento põe as aparências em questão.']
  ]],
  virtue: ['Coragem e justo meio', 'uma balança com a coragem entre dois extremos', [
    ['🛡️', 'Covardia', 'Falta de coragem diante do risco.'],
    ['⚖️', 'Coragem', 'Resposta adequada à situação, guiada pela razão.'],
    ['🔥', 'Temeridade', 'Excesso de ousadia diante do risco.']
  ]],
  duty: ['Duas perguntas sobre a mesma decisão', 'uma porta com dois visores: regra e efeitos', [
    ['📏', 'Kant · dever', 'Poderia querer que a regra da minha ação valesse para todos?'],
    ['⚖️', 'Bentham · consequências', 'Que opção traz a maior felicidade para o maior número?']
  ]],
  garden: ['O tetrafármaco de Epicuro', 'quatro frascos num jardim tranquilo', [
    ['🏛️', 'Deuses', 'Não temer os deuses.'],
    ['⌛', 'Morte', 'Não temer a morte.'],
    ['🍞', 'Bem', 'O bem necessário é acessível.'],
    ['🩹', 'Dor', 'O mal pode ser suportado.']
  ]],
  stoic: ['Sêneca · ação e serenidade', 'uma carroça e um cão preso pela coleira', [
    ['🛞', 'Carroça', 'As circunstâncias seguem seu curso.'],
    ['🐕', 'Cão', 'Pode acompanhar ou resistir ao movimento.'],
    ['🧠', 'Escolha', 'A razão orienta a atitude diante do que acontece.']
  ]],
  friendship: ['Amizade · agradável, útil e bom', 'uma mesa posta com três lugares e um saleiro', [
    ['🎲', 'Agradável', 'A companhia é prazerosa.'],
    ['🧰', 'Útil', 'A relação traz um benefício.'],
    ['🧂', 'Bom', 'O caráter e a convivência sustentam a amizade.']
  ]],
  love: ['Três formas de amor', 'três portas com símbolos de cuidado, amizade e desejo', [
    ['🫶', 'Ágape', 'Amor associado à doação e ao cuidado.'],
    ['🤝', 'Philia', 'Afeto e vínculo de amizade.'],
    ['💘', 'Eros', 'Amor associado ao desejo e à atração.']
  ]],
  bioethics: ['Quatro princípios da bioética', 'quatro cartões na mesa de uma consulta', [
    ['🗣️', 'Autonomia', 'Informação e participação livre na decisão.'],
    ['🤲', 'Beneficência', 'Promover o bem.'],
    ['🛡️', 'Não maleficência', 'Evitar causar danos.'],
    ['⚖️', 'Justiça', 'Considerar a distribuição justa de recursos.']
  ]],
  dialogue: ['Ética do discurso', 'uma mesa redonda em que todas as cadeiras têm voz', [
    ['👥', 'Participar', 'Incluir as pessoas afetadas pela norma.'],
    ['💬', 'Argumentar', 'Ouvir e apresentar razões livremente.'],
    ['🤝', 'Buscar consenso', 'Construir um acordo sem coerção.']
  ]],
  senses: ['Sensação, emoção, sentimento e razão', 'uma janela, um coração e um caderno de decisões', [
    ['👂', 'Sensação', 'Percepção por meio dos sentidos.'],
    ['⚡', 'Emoção', 'Reação afetiva a uma experiência.'],
    ['💗', 'Sentimento', 'Experiência afetiva reconhecida pela pessoa.'],
    ['💭', 'Razão', 'Reflexão que ajuda a avaliar como agir.']
  ]]
};

function findStudyVisual(item) {
  const philosophyVisuals = ['ethics', 'cave', 'cave', 'virtue', 'virtue', 'garden',
    'stoic', 'duty', 'duty', 'duty', 'bioethics', 'dialogue'];
  let key = item.visualKey || philosophyVisuals[Number(item.id.replace(/^phi-/, '')) - 1];
  const title = item.title.toLowerCase();
  if (item.unit?.startsWith('Geografia')) {
    if (/terra firme|várzea|igapó/.test(title)) key = 'flooded';
    if (/evapotranspiração|chuvas convectivas/.test(title)) key = 'cycle';
    if (/sub-regiões|zona da mata|sertão|agreste|meio-norte|mata dos cocais|caatinga/.test(title)) key = 'northeast';
    if (/são francisco/.test(title)) key = 'river';
    if (/borborema/.test(title)) key = 'borborema';
    if (/serapilheira/.test(title)) key = 'litter';
    if (/amazônia legal/.test(title)) key = 'northTerritories';
    if (/brasília|candangos|urbanização do centro/.test(title)) key = 'brasilia';
    if (/pantanal/.test(title)) key = 'floods';
    if (item.unit.endsWith('Centro_Oeste') || item.unit === 'Geografia_Brasil') {
      if (/bacias hidrográficas do centro|bacia do paraguai|bacia do paraná|bacia amazônica|bacia tocantins/.test(title)) key = 'basins';
      if (/climas do centro|clima · tropical|cerrado/.test(title)) key = 'climate';
    }
  }
  if (!key) return null;
  const [caption, object, cards] = studyVisuals[key];
  return { caption, object, cards };
}

function buildVisual({ caption, cards }) {
  const figure = document.createElement('figure');
  figure.className = 'memory-visual';
  const title = document.createElement('figcaption');
  title.textContent = caption;
  const list = document.createElement('ol');
  for (const [symbol, label, detail] of cards) {
    const card = document.createElement('li');
    const icon = document.createElement('span');
    icon.textContent = symbol;
    icon.setAttribute('aria-hidden', 'true');
    const heading = document.createElement('strong');
    heading.textContent = label;
    const copy = document.createElement('small');
    copy.textContent = detail;
    card.append(icon, heading, copy);
    list.append(card);
  }
  figure.append(title, list);
  return figure;
}

const philosophyStudy = [
  ['O anel de Giges', 'ethics',
    'Quem apresenta o mito do anel de Giges e que dilema o mito levanta sobre nossas ações?',
    'No relato, um pastor ganha o poder de ficar invisível. A possibilidade de agir sem ser descoberto põe à prova a relação entre justiça e medo da punição.',
    'Platão. O mito pergunta se agiríamos com justiça mesmo podendo praticar uma injustiça sem sermos descobertos ou punidos.'],
  ['Moral e reflexão ética', 'ethics',
    'O que é moral e como a reflexão ética ajuda a escolher uma ação?',
    'A moral reúne valores, normas e hábitos de convivência. A reflexão ética examina os princípios que orientam as escolhas.',
    'Moral é o conjunto de normas e valores aceitos por um grupo. A ética examina quais razões ou princípios justificam agir de determinada maneira.'],
  ['Princípio da utilidade', 'duty',
    'Que corrente Jeremy Bentham difundiu e como funciona o princípio da maior felicidade?',
    'Imagine duas decisões que afetam toda a turma. Compare o bem-estar e o sofrimento que cada uma pode produzir para as pessoas envolvidas.',
    'Utilitarismo. Bentham propõe avaliar as consequências e buscar a maior felicidade para o maior número de pessoas.'],
  ['Hedonismo', 'garden',
    'Qual teoria considera o prazer o bem supremo e como ela o relaciona à felicidade?',
    'O texto apresenta uma corrente antiga em que a experiência do prazer é central. Epicuro desenvolve uma forma de hedonismo que valoriza a moderação.',
    'Hedonismo. Nessa perspectiva, a felicidade depende da experiência do prazer.'],
  ['Ética das virtudes', 'virtue',
    'A que filósofo o trabalho associa a ética das virtudes e o que essa teoria avalia nas escolhas?',
    'Uma escolha pode revelar honestidade, coragem ou generosidade. A repetição de boas escolhas contribui para formar o caráter.',
    'Aristóteles. A ética das virtudes examina o caráter e as qualidades que as escolhas da pessoa manifestam.'],
  ['Consequencialismo', 'duty',
    'Por que o utilitarismo é uma ética consequencialista?',
    'Para avaliar uma escolha, considere os benefícios e prejuízos que ela produz para as pessoas envolvidas.',
    'Porque a avaliação moral se baseia nos resultados da ação. No utilitarismo, contam os efeitos sobre o bem-estar dos envolvidos.'],
  ['Caráter e consequências', 'virtue',
    'Que corrente se concentra nas qualidades de quem escolhe? Como seu critério difere do utilitarismo?',
    'A ética das virtudes considera o caráter. O utilitarismo avalia como a ação afeta as pessoas envolvidas.',
    'A ética das virtudes avalia o caráter revelado nas escolhas. O utilitarismo avalia as consequências para o bem-estar.'],
  ['Liberdade e responsabilidade', 'virtue',
    'Por que a liberdade de escolha importa na avaliação ética de uma ação em Aristóteles?',
    'Compare um gesto feito por decisão própria com um gesto feito sob coerção. A possibilidade de escolher importa para atribuir responsabilidade.',
    'Aristóteles liga virtude e vício às escolhas voluntárias. A responsabilidade pela ação muda quando a pessoa é forçada a agir.'],
  ['Virtude, falta e excesso', 'virtue',
    'Explique o justo meio e dê um exemplo que mostre uma virtude, o vício por falta e o vício por excesso.',
    'O justo meio é a medida adequada à situação, guiada pela razão. A coragem ajuda a reconhecer a diferença entre recuar por medo e correr riscos sem prudência.',
    'A coragem é uma resposta adequada ao perigo. A covardia é a falta de coragem. A temeridade é o excesso de ousadia.'],
  ['Dever na ética kantiana', 'duty',
    'Qual filósofo avalia a ação segundo um dever que pode valer para todos? Como aplicar esse critério?',
    'Para testar uma escolha, formule a regra que você está seguindo e imagine todas as pessoas usando a mesma regra.',
    'Immanuel Kant. Pergunte se você poderia querer que a máxima, ou regra da sua ação, se tornasse uma lei universal.'],
  ['Tetrafármaco e os deuses', 'garden',
    'O que Epicuro defendia sobre os deuses e por que isso afastaria o medo?',
    'O tetrafármaco reúne quatro remédios filosóficos para lidar com os temores e alcançar tranquilidade.',
    'Para Epicuro, os deuses são bem-aventurados e não interferem nos acontecimentos humanos. Por isso, não há razão para temer seu castigo.'],
  ['Tetrafármaco e a morte', 'garden',
    'Por que, segundo Epicuro, a morte não deve ser temida?',
    'Para Epicuro, sentir depende de estar vivo. Reflita sobre quando podemos experimentar dor ou prazer.',
    'Enquanto vivemos, a morte não está presente. Quando ela chega, já não temos sensação e não podemos experimentá-la.'],
  ['Desejos criados pela publicidade', 'garden',
    'Como Epicuro avaliaria a promessa de que comprar certa marca é necessário para ser feliz? Relacione a resposta à ataraxia.',
    'A publicidade pode criar uma sensação de necessidade que não corresponde às necessidades do corpo ou à tranquilidade da alma.',
    'Ele veria esse desejo como uma falsa necessidade que pode perturbar a alma. Moderar esses desejos favorece a ataraxia, ou tranquilidade da alma.'],
  ['A escola de Sêneca', 'stoic',
    'A que corrente filosófica pertence Sêneca e qual papel ela dá à razão?',
    'A corrente de Sêneca valoriza orientar as escolhas pela razão e lidar com acontecimentos fora do nosso controle.',
    'Estoicismo. A razão ajuda a orientar as escolhas e a lidar com as paixões e as circunstâncias.'],
  ['Logos', 'stoic',
    'Como os estoicos chamam a razão universal que ordena o universo?',
    'O estoicismo descreve o universo como uma ordem racional. A carroça da metáfora ajuda a imaginar o curso dos acontecimentos.',
    'Logos, a razão universal que ordena o cosmos.'],
  ['O cão e a carroça', 'stoic',
    'O que a metáfora estoica do cão preso à coleira ensina sobre liberdade e destino?',
    'Imagine um cão preso a uma carroça em movimento. Ele pode caminhar junto dela ou resistir à direção em que ela segue.',
    'A carroça representa o curso dos acontecimentos. O cão ilustra a liberdade de escolher como reagir às circunstâncias que não pode controlar.'],
  ['Euthymia', 'stoic',
    'O que Euthymia significa no contexto do trabalho sobre Sêneca?',
    'O trabalho associa o termo a um estado de ânimo estável, com serenidade diante dos acontecimentos.',
    'Euthymia é uma disposição tranquila e equilibrada, sem extremos de alegria ou tristeza.'],
  ['Razão e paixões', 'stoic',
    'Como os estoicos propõem lidar com as paixões que podem dominar nossas escolhas?',
    'Imagine uma situação de raiva em que você consegue refletir antes de agir. Essa pausa permite escolher a atitude.',
    'Devemos examinar as paixões e orientar as escolhas pela razão, evitando agir sob o domínio de emoções e desejos excessivos.'],
  ['Epicuro e Sêneca', 'garden',
    'O que Epicuro e Sêneca têm em comum na busca da felicidade?',
    'Epicuro relaciona a tranquilidade à moderação dos desejos. Sêneca destaca a razão e a atitude diante das circunstâncias.',
    'Os dois valorizam a tranquilidade da alma e buscam lidar com perturbações que prejudicam uma vida feliz.'],
  ['Felicidade e maneira de agir', 'virtue',
    'O que Aristóteles, Epicuro e Sêneca têm em comum ao relacionar ética e felicidade?',
    'Cada autor enfatiza um caminho: virtudes em Aristóteles, moderação dos desejos em Epicuro e razão diante das circunstâncias em Sêneca.',
    'Os três entendem que a felicidade depende da forma como vivemos e agimos.'],
  ['Razão e imperativo categórico', 'duty',
    'Qual filósofo formula o imperativo categórico e qual é o papel da razão nessa teoria?',
    'A razão examina se a regra de uma ação pode valer para qualquer pessoa nas mesmas condições.',
    'Kant. A razão permite formular e testar princípios morais de validade universal.'],
  ['Sensação, emoção e sentimento', 'senses',
    'Diferencie sensação, emoção e sentimento e dê um exemplo de cada.',
    'Imagine ouvir uma música. O som é recebido pelos sentidos, a surpresa pode ser imediata e a saudade pode continuar após a música terminar.',
    'Sensação é a percepção de estímulos, como ouvir um som. Emoção é a reação afetiva, como um susto. Sentimento é uma experiência afetiva que pode persistir, como a saudade.'],
  ['Hume e a motivação para agir', 'senses',
    'Qual filósofo associa a motivação para agir aos sentimentos e às paixões? Qual papel ele dá à razão?',
    'Considere um gesto que desperta aprovação. Podemos investigar as razões dessa aprovação e perguntar o que de fato nos motiva a agir.',
    'David Hume. Os sentimentos e as paixões motivam a ação. A razão ajuda a compreender as circunstâncias, causas e meios.'],
  ['Ágape, Philia e Eros', 'love',
    'Como distinguir Ágape, Philia e Eros pelos vínculos que cada termo descreve?',
    'Compare a benevolência para com qualquer pessoa, a reciprocidade entre amigos e a atração amorosa.',
    'Ágape é amor benevolente, associado ao cuidado. Philia é o afeto recíproco da amizade ou da comunidade. Eros está ligado ao desejo e à atração.'],
  ['Aristóteles, Montaigne e amizade', 'friendship',
    'O que torna a amizade virtuosa para Aristóteles e Montaigne na comparação proposta pelo trabalho? Ser amigo justifica prejudicar terceiros?',
    'A questão compara amizade, bem-querer e melhora mútua. Pense no que acontece quando ajudar um amigo cria uma injustiça para outra pessoa.',
    'A amizade virtuosa envolve bem-querer, aprendizado e melhora mútuos. A amizade deve ser pautada pela ética e não justifica prejudicar terceiros.'],
  ['Amizade na Ética a Nicômaco', 'friendship',
    'Quem escreveu a Ética a Nicômaco e por que a amizade aparece numa obra sobre a vida feliz?',
    'Na obra, refletir sobre uma vida boa envolve olhar para a convivência e para quem compartilha nossas ações.',
    'Aristóteles. Ele considera a amizade necessária à felicidade e à vida virtuosa.'],
  ['Amizade e prosperidade', 'friendship',
    'Qual filósofo considera os amigos indispensáveis inclusive a quem possui riqueza e poder? Por quê?',
    'No trecho do trabalho, a prosperidade ganha sentido quando pode ser compartilhada e usada para fazer o bem.',
    'Aristóteles. A amizade dá ocasião para fazer o bem e ajuda a sustentar a prosperidade e a vida em comum.'],
  ['Agradável, útil e bom', 'friendship',
    'Diferencie o agradável, o útil e o bom no vocabulário usado para discutir a amizade em Aristóteles.',
    'Pense numa companhia prazerosa, alguém que ajuda a alcançar uma meta e uma amizade que valoriza o caráter de cada pessoa.',
    'Agradável é o que proporciona prazer. Útil é o que serve como meio para um fim. Bom é o que é valorizado pelo seu próprio bem ou, na amizade virtuosa, pelo caráter da pessoa.'],
  ['Provar sal juntos', 'friendship',
    'O que Aristóteles quer dizer com a expressão “ter provado sal juntos” ao falar de amizade?',
    'Imagine o sal compartilhado em muitas refeições. A imagem representa o tempo e as experiências em comum.',
    'Uma amizade profunda exige tempo e convivência para as pessoas se conhecerem e criarem confiança.']
].map(([title, visualKey, written, lesson, model], index) => ({
  id: 'trabalho-' + (index + 1),
  title, visualKey, written, lesson, model,
  source: 'Trabalho Final de Filosofia, 7º ano · questão ' + (index + 1)
}));

const writtenAdaptations = {
  'co-q20-caracteristicas': {
    written: 'Quais estados e unidade federativa formam o Centro-Oeste? Como se destacam sua população e sua economia?',
    model: 'Mato Grosso, Mato Grosso do Sul, Goiás e Distrito Federal. O Centro-Oeste não é a região mais populosa do país. Seu agronegócio se destaca, inclusive na produção de soja.'
  },
  'co-q21-estados': {
    written: 'A que região pertence cada estado: Mato Grosso, Tocantins, Pernambuco, Goiás, Amazonas e Bahia?',
    model: 'Mato Grosso e Goiás ficam no Centro-Oeste. Tocantins e Amazonas ficam no Norte. Pernambuco e Bahia ficam no Nordeste.'
  },
  'co-extra-associacao': {
    written: 'Quais são os três estados da Região Centro-Oeste?',
    model: 'Mato Grosso, Mato Grosso do Sul e Goiás.'
  },
  'eng-1': {
    written: 'Use “cook” in the Past Continuous: “Yesterday at 6 PM, Mary ______ dinner.”',
    promptPt: 'Use o verbo “cook” no Past Continuous para completar a frase.',
    model: 'Yesterday at 6 PM, Mary was cooking dinner.'
  },
  'eng-3': {
    written: 'Use “ring” in the Simple Past: “The phone ______ while they were having dinner.”',
    promptPt: 'Use o verbo “ring” no Simple Past para completar a frase.',
    model: 'The phone rang while they were having dinner.'
  }
};

render();
