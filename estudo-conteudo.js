const studyTracks = [
  ['geo', 'norte', 'Norte', '🌳', [
    ['Território, clima e floresta', 0, 6],
    ['Matas de inundação e rios voadores', 6, 12],
    ['Relevo, rios e água subterrânea', 12, 17],
    ['Povoamento e ocupação da Amazônia', 17, 22],
    ['Economia e conservação da Amazônia', 22, 28]
  ]],
  ['geo', 'nordeste', 'Nordeste', '🌵', [
    ['Estados, população e povoamento', 0, 4],
    ['Zona da Mata, Sertão e Caatinga', 4, 8],
    ['Agreste e Meio-Norte', 8, 12],
    ['Rio São Francisco, relevo e chuvas', 12, 15],
    ['Migrações, economia e seca', 15, 20]
  ]],
  ['geo', 'centro-oeste', 'Centro-Oeste', '🏞️', [
    ['Vegetação, climas e povoamento', 0, 3],
    ['As quatro bacias hidrográficas', 3, 7],
    ['Estados e características da região', 7, 11],
    ['Brasília, Pantanal e localização', 11, 15],
    ['Território, capital e população indígena', 15, 21],
    ['Ocupação, migrações e urbanização', 21, 28],
    ['Climas, biomas e relevo', 28, 34],
    ['Hidrografia e integração territorial', 34, 40],
    ['Agronegócio, serviços e turismo', 40, 45]
  ]],
  ['geo', 'brasil', 'Regiões do Brasil', '🗺️', [
    ['Nordeste em perspectiva', 0, 7],
    ['Centro-Oeste em perspectiva', 7, 14]
  ]]
];

const studyUnits = {
  norte: 'Geografia_Regiao_Norte', nordeste: 'Geografia_Regiao_Nordeste',
  'centro-oeste': 'Geografia_Regiao_Centro_Oeste', brasil: 'Geografia_Brasil'
};

const philosophyShort = {
  'phi-1': 'Imagine que ninguém viu um colega furar a fila. A moral reúne valores e regras de convivência. A ética pergunta por que a regra é justa e como devemos agir.',
  'phi-2': 'Imagine decidir no impulso porque todos estão fazendo o mesmo. Para Platão, a razão ajuda a examinar desejos e opiniões antes de escolher o que é justo.',
  'phi-3': 'Imagine conhecer o mundo só pelas sombras na parede. Na caverna de Platão, sair e ver a luz representa aprender a questionar o que parece verdadeiro.',
  'phi-4': 'Uma pessoa vira boa jogadora praticando. Para Aristóteles, o caráter também se forma na prática. Ser honesto de forma repetida ajuda a formar uma virtude.',
  'phi-5': 'Diante do perigo, fugir sempre pode ser covardia. Correr qualquer risco pode ser temeridade. Escolher a atitude adequada é a coragem, o justo meio entre os excessos.',
  'phi-6': 'Imagine trocar a ansiedade de comprar tudo por descanso, comida simples e bons amigos. Epicuro liga a felicidade a prazeres moderados e à tranquilidade, chamada ataraxia.',
  'phi-7': 'Você não controla a chuva no dia do jogo. Pode decidir como reagir. Os estoicos usam a razão para orientar escolhas quando a situação foge do nosso controle.',
  'phi-8': 'Pense nesta regra: “Posso mentir sempre que me convém”. Kant pergunta se você poderia querer que todos agissem assim. Esse teste ajuda a avaliar a regra da ação.',
  'phi-9': 'A turma só pode escolher um passeio. Jeremy Bentham perguntaria qual opção traz mais bem-estar para as pessoas afetadas. Esse é o princípio da maior felicidade.',
  'phi-10': 'Imagine contar a verdade quando ela pode causar um problema. Kant examina o dever e a regra usada. O utilitarismo compara as consequências das escolhas possíveis.',
  'phi-11': 'Antes de um procedimento, a pessoa precisa entender riscos e escolhas. Isso é autonomia. Bioética também envolve promover o bem, evitar danos e agir com justiça.',
  'phi-12': 'A escola vai mudar uma regra. Para Habermas, os afetados devem poder falar, ouvir razões e buscar um acordo sem pressão.'
};

const philosophyGroups = [
  ['Regras, escolhas e o anel de Giges', [1, 2], [1, 2], 1],
  ['Platão, Aristóteles e o justo meio', [3, 4, 5], [5, 7, 8, 9], 9],
  ['Dever, consequências e Kant', [8, 9, 10], [3, 6, 10, 21], 21],
  ['Epicuro e a tranquilidade', [6], [4, 11, 12, 13], 13],
  ['Sêneca: razão, paixões e felicidade', [7], [14, 15, 16, 17, 18, 19, 20], 16],
  ['Sensações, sentimentos e escolhas', [11], [22, 23], 22],
  ['Amor, amizade e diálogo', [12], [24, 25, 26, 27, 28, 29], 29]
];

const philosophyChecks = {
  1: ['O anel de Giges coloca qual escolha à prova?', 'Agir com justiça mesmo quando ninguém está vendo.', 'Ficar invisível para conseguir sair de uma caverna.', 'Escolher o maior prazer quando todos estão olhando.'],
  9: ['Qual par representa a falta e o excesso de coragem?', 'Covardia e temeridade.', 'Justiça e autonomia.', 'Prazer e tranquilidade.'],
  13: ['Que resposta Epicuro daria à ideia de que uma marca é indispensável para ser feliz?', 'É um desejo que pode perturbar a tranquilidade.', 'O desejo que a publicidade cria sempre deve ser satisfeito.', 'A marca é o único caminho para a ataraxia.'],
  16: ['Na metáfora estoica, o que o cão pode escolher?', 'Como reage ao movimento da carroça.', 'O destino e a direção de todos os acontecimentos.', 'Se as circunstâncias existem ou desaparecem.'],
  22: ['Qual exemplo descreve um sentimento que pode durar além do estímulo?', 'Sentir saudade depois que a música termina.', 'Ouvir a primeira nota de uma música.', 'Assustar-se na hora com um barulho.'],
  29: ['O que “provar sal juntos” quer dizer no contexto da amizade?', 'Compartilhar experiências e criar confiança com o tempo.', 'Ter os mesmos gostos para evitar discordâncias.', 'Ajudar os amigos apenas quando a relação traz vantagem.']
};

function buildStudyCatalog() {
  const catalog = studyTracks.map(([area, id, title, icon, definitions]) => {
    const episodes = questions.filter(q => q.unit === studyUnits[id]);
    const modules = definitions.map(([name, start, end], index) => {
      const lessons = episodes.slice(start, end).map(item => ({ ...item, ...writtenAdaptations[item.id] }));
      const checks = [episodes[start], episodes[start + Math.floor((end - start) / 2)], episodes[end - 1]];
      return { id: id + '-' + (index + 1), name, lessons, checks, written: lessons[Math.floor(lessons.length / 2)] };
    });
    return { area, id, title, icon, modules };
  });
  const original = number => {
    const item = questions.find(q => q.id === 'phi-' + number);
    return { ...item, short: philosophyShort[item.id] };
  };
  const final = number => philosophyStudy[number - 1];
  const modules = philosophyGroups.map(([name, originals, finals, written], index) => {
    const checks = originals.slice(0, 2).map(original);
    if (philosophyChecks[written]) {
      const [question, ...options] = philosophyChecks[written];
      checks.push({ id: 'phi-check-' + written, question, options: options.map((text, i) => [text, i === 0]),
        explanation: final(written).model, tip: final(written).lesson });
    } else if (originals[2]) {
      checks.push(original(originals[2]));
    }
    return { id: 'filosofia-' + (index + 1), name, lessons: [...originals.map(original), ...finals.map(final)],
      checks, written: final(written) };
  });
  catalog.push({ area: 'phi', id: 'filosofia', title: 'Ideias e escolhas', icon: '💡', modules });
  return catalog;
}
