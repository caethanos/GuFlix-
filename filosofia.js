(() => {
  const items = [
    [1,"Platão e o anel de Giges","O pastor Giges encontra um anel que o torna invisível. Platão usa a história para perguntar se alguém continuaria sendo justo quando ninguém pudesse descobrir suas ações.","Imagine que você pudesse furar a fila sem ninguém ver. Você faria isso? A história testa se a justiça depende só do medo da punição.","Qual filósofo apresenta o mito do anel de Giges?",["Platão","Jeremy Bentham","Aristóteles"],"Platão","Platão apresenta o mito em A República."],
    [2,"Moral e ética","Moral é o conjunto de costumes e normas de um grupo. Ética é a reflexão sobre essas regras e sobre o que é justo fazer.","As regras combinadas da sala lembram a moral. Perguntar se uma regra é justa e por quê é fazer uma reflexão ética.","Qual alternativa diferencia moral e ética?",["Moral: costumes e normas; ética: reflexão crítica sobre como agir.","Moral: leis da natureza; ética: hábitos de uma turma.","Moral e ética significam exatamente a mesma coisa."],"Moral: costumes e normas; ética: reflexão crítica sobre como agir.","Moral reúne normas e costumes; ética examina criticamente as ações."],
    [3,"Utilitarismo e maior felicidade","O utilitarismo avalia as ações por suas consequências e procura promover o maior bem-estar possível para o maior número de pessoas. O enunciado associa essa corrente a Jeremy Bentham.","Imagine dividir uma pizza para que o maior número de colegas fique satisfeito. O utilitarismo pergunta qual escolha gera mais bem-estar para todos os envolvidos.","Qual corrente busca a maior felicidade para o maior número?",["Utilitarismo","Estoicismo","Ética das virtudes"],"Utilitarismo","Jeremy Bentham é um dos principais representantes do utilitarismo."],
    [4,"Hedonismo","O hedonismo coloca o prazer no centro da reflexão sobre a felicidade. Isso não significa necessariamente buscar qualquer prazer sem pensar nas consequências.","Pense em escolher uma atividade porque ela dá prazer, como ouvir música ou brincar. O hedonismo investiga o papel do prazer na vida feliz.","Qual teoria coloca o prazer como bem central?",["Hedonismo","Utilitarismo","Dogmatismo"],"Hedonismo","Hedonismo é a corrente filosófica associada ao prazer."],
    [5,"Ética das virtudes — Aristóteles","A ética das virtudes observa o caráter e as qualidades que desenvolvemos com nossas escolhas e hábitos, como coragem, justiça e generosidade.","O caráter é como uma planta: cresce com hábitos repetidos. Praticar honestidade e generosidade ajuda a desenvolver virtudes.","Qual filósofo é associado à ética das virtudes?",["Aristóteles","Jeremy Bentham","Kant"],"Aristóteles","Aristóteles é o principal autor associado à ética das virtudes."],
    [6,"Ética utilitarista e consequências","O utilitarismo é consequencialista: considera os resultados de uma ação e os benefícios ou prejuízos que ela produz para as pessoas envolvidas.","Antes de escolher um passeio para a turma, pense: quantas pessoas serão beneficiadas? Alguém será prejudicado?","Qual corrente julga as ações principalmente por suas consequências?",["Ética utilitarista","Ética kantiana","Ética das virtudes"],"Ética utilitarista","A avaliação utilitarista considera as consequências das ações."],
    [7,"Valores e qualidades: ética das virtudes","A ética das virtudes destaca o caráter e qualidades como coragem, justiça, generosidade e prudência. Não olha apenas para o resultado isolado de uma ação.","Uma pessoa corajosa não é definida por ganhar uma competição, mas por desenvolver coragem e agir com responsabilidade.","Que teoria destaca caráter, valores e qualidades?",["Ética das virtudes","Utilitarismo","Hedonismo"],"Ética das virtudes","A ética das virtudes investiga o tipo de pessoa que estamos nos tornando."],
    [8,"Liberdade de escolha e responsabilidade","A questão relaciona a avaliação moral de uma ação à liberdade de escolha. Em Aristóteles, escolhas deliberadas e hábitos participam da formação do caráter.","Se alguém esbarra em você sem querer, isso é diferente de escolher empurrar alguém de propósito. A intenção e a liberdade importam.","Segundo o enunciado, quem relaciona virtude à escolha livre?",["Aristóteles","Platão","Sócrates"],"Aristóteles","A virtude aristotélica envolve escolhas deliberadas."],
    [9,"Virtude como justo meio","Para Aristóteles, a virtude procura um meio-termo adequado entre extremos. Coragem fica entre covardia, que é falta, e imprudência ou temeridade, que é excesso.","Pense no volume da música: baixo demais quase não se ouve; alto demais incomoda. A coragem procura o ponto adequado, conforme a situação.","Dê um exemplo de virtude e dos extremos por falta e por excesso.",[],"Exemplo: coragem entre covardia e imprudência.","O meio-termo não é uma média matemática; depende da situação e exige prudência."],
    [10,"Ética kantiana e dever","Kant destaca o dever e os princípios que poderiam valer para todas as pessoas. O imperativo categórico convida a agir segundo regras que possamos querer como leis universais.","Imagine a regra: posso mentir quando me convém. Kant convida a perguntar se seria bom que todos seguissem essa regra.","Qual filósofo está associado ao imperativo categórico?",["Immanuel Kant","Aristóteles","Jeremy Bentham"],"Immanuel Kant","Kant fundamenta sua ética no dever e em princípios universais."],
    [11,"Epicuro e os deuses","No tetrafármaco, Epicuro procura afastar medos que impedem a felicidade. A ideia apresentada na questão é que os deuses são perfeitos e não interferem na vida humana.","Pense em não viver preocupado o tempo todo com algo que não está interferindo na sua vida. Epicuro quer afastar o medo que perturba a tranquilidade.","Segundo a questão, como Epicuro entende os deuses?",["São perfeitos, mas não interferem na vida das pessoas.","São vingativos e devemos temê-los.","Exigem oferendas o tempo todo."],"São perfeitos, mas não interferem na vida das pessoas.","A resposta corresponde à alternativa indicada no trabalho."],
    [12,"Epicuro: por que não temer a morte?","A formulação de Epicuro é: enquanto estamos vivos, a morte não está presente; quando ela chega, já não sentimos. Assim, não faz sentido sofrer antecipadamente.","É como sofrer hoje por uma prova que ainda nem chegou. Epicuro ensina a não sofrer antecipadamente com a morte.","Por que Epicuro diz que não devemos temer a morte?",["Quando estamos vivos, a morte não está presente; quando chega, não sentimos mais nada.","Porque voltaremos em outra vida.","Porque a morte inicia prazeres luxuosos."],"Quando estamos vivos, a morte não está presente; quando chega, não sentimos mais nada.","Essa é a ideia central da resposta de Epicuro sobre a morte."],
    [13,"Epicuro: desejos e publicidade","Epicuro distingue desejos naturais e necessários de desejos vazios ou opiniões falsas que perturbam a alma. A serenidade depende de aprender a limitar desejos.","Um anúncio pode fazer você achar que precisa de um tênis novo para ser feliz. Epicuro perguntaria se isso é uma necessidade real ou um desejo criado.","O que Epicuro diria sobre desejos criados pela publicidade?",["Podem ser falsas opiniões que perturbam a alma; não precisamos deles.","São sempre naturais e devem ser satisfeitos.","São a única forma de prazer verdadeiro."],"Podem ser falsas opiniões que perturbam a alma; não precisamos deles.","A questão associa esses desejos a falsas opiniões e perturbação."],
    [14,"Sêneca e o estoicismo","Sêneca é um representante do estoicismo. Essa corrente valoriza a razão, a virtude e a capacidade de não ser dominado pelas paixões.","Imagine respirar e pensar antes de reagir quando algo dá errado. O estoicismo ensina a orientar as escolhas pela razão.","A qual corrente filosófica Sêneca está associado?",["Estoicismo","Hedonismo","Epicurismo"],"Estoicismo","Sêneca é um dos principais representantes romanos do estoicismo."],
    [15,"Logos: a razão universal","Para os estoicos, Logos é a razão universal que organiza o universo. É um princípio racional presente na ordem do mundo.","Pense nas regras que organizam um jogo ou no ritmo que mantém uma música. Para os estoicos, Logos é a razão que organiza o universo.","Qual conceito representa a razão universal estoica?",["Logos","Aponia","Ataraxia"],"Logos","Logos é o princípio racional que organiza o universo."],
    [16,"Liberdade e destino no estoicismo","A questão apresenta a ideia de que temos alguma liberdade de ação, mas não controlamos todo o caminho ou tudo o que acontece. A atitude diante dos fatos importa.","Um cachorro preso à coleira pode escolher como caminhar, mas não controla todo o trajeto. A analogia ajuda a pensar nos limites da liberdade.","Como a questão descreve a liberdade humana diante do destino?",["Temos alguma liberdade, mas não controlamos todo o caminho.","Controlamos totalmente o futuro.","Não temos nenhuma escolha."],"Temos alguma liberdade, mas não controlamos todo o caminho.","A resposta combina limites do destino e liberdade de atitude."],
    [17,"Euthymia e equilíbrio","A questão descreve Euthymia como um estado de humor equilibrado e tranquilidade, sem extremos de alegria ou tristeza.","Imagine um lago tranquilo: não está explodindo de alegria nem tomado por tristeza. A imagem ajuda a lembrar a ideia de equilíbrio.","O que significa Euthymia na questão?",["Estado de humor equilibrado e tranquilidade, sem extremos.","Euforia exagerada o tempo todo.","Tristeza profunda."],"Estado de humor equilibrado e tranquilidade, sem extremos.","A resposta acompanha a definição apresentada no trabalho."],
    [18,"Razão e paixões no estoicismo","Os estoicos defendem que não devemos deixar as paixões controlarem nossas escolhas. A razão deve orientar nossa maneira de agir.","Quando fica com muita raiva, imagine um semáforo: pare, respire e pense antes de agir. A razão ajuda a escolher a resposta.","O que devemos fazer diante das paixões, segundo a ideia estoica?",["Não deixar que controlem as escolhas; usar a razão.","Deixar que comandem todas as ações.","Estimular todas as emoções ao máximo."],"Não deixar que controlem as escolhas; usar a razão.","A questão valoriza o uso da razão para orientar as ações."],
    [19,"Tranquilidade da alma","A questão aproxima reflexões sobre felicidade e tranquilidade da alma, evitando perturbações que afastam uma vida equilibrada.","Pense em duas pessoas que procuram caminhos diferentes para chegar a um lugar calmo. A tranquilidade é um ponto importante nessas filosofias.","Qual ideia está ligada à tranquilidade da alma?",["Tranquilidade da alma e menor perturbação.","Consumo exagerado.","Isolamento de todos os amigos."],"Tranquilidade da alma e menor perturbação.","A resposta retoma a ideia de serenidade apresentada na questão."],
    [20,"Ética e felicidade","A questão relaciona a felicidade à ética e à maneira como agimos no mundo. As correntes estudadas oferecem caminhos diferentes para pensar uma vida boa.","Pense em professores diferentes que ensinam de jeitos diferentes, mas ajudam você a viver melhor. As filosofias discutidas relacionam felicidade ao modo de viver.","O que as concepções de felicidade estudadas têm em comum?",["Relacionam felicidade à ética e à forma como agimos no mundo.","Defendem prazer físico sem limites.","Afirmam que os deuses controlam cada escolha."],"Relacionam felicidade à ética e à forma como agimos no mundo.","A alternativa resume a relação entre felicidade e ética indicada no trabalho."],
    [21,"Kant, razão e julgamento moral","Kant afirma que a razão deve orientar o julgamento moral por princípios que possam valer para todos. O imperativo categórico ajuda a testar as regras das nossas ações.","Pergunte: seria justo se todos fizessem isso? Esse teste ajuda a perceber se a regra da ação pode ser universal.","Qual filósofo associa o julgamento moral a princípios universais?",["Immanuel Kant","David Hume","Epicuro"],"Immanuel Kant","Kant destaca a razão e os princípios universais."],
    [22,"Sensação, emoção e sentimento","Sensação é a percepção de estímulos; emoção é uma reação; sentimento é uma experiência que tende a durar mais tempo. A questão pede distinguir os três conceitos.","Toque em algo gelado: perceber o frio é sensação; a surpresa pode ser emoção; o carinho ou a preocupação que permanece pode ser sentimento.","Explique a diferença entre sensação, emoção e sentimento.",[],"Sensação recebe estímulos; emoção é uma reação; sentimento tende a durar mais tempo.","Use um exemplo para mostrar como os três conceitos são diferentes."],
    [23,"David Hume: razão e paixões","Hume destaca que a razão sozinha não é suficiente para motivar nossas ações. As paixões e os sentimentos também têm papel fundamental na motivação humana.","A razão pode ajudar a montar um plano, mas o que você sente também pode dar vontade de agir. Hume destaca o papel das paixões.","Qual filósofo destaca o papel das paixões na motivação humana?",["David Hume","Immanuel Kant","Aristóteles"],"David Hume","Hume enfatiza a participação das paixões na ação humana."],
    [24,"Ágape, Philia e Eros","Ágape é benevolência ou amor ao próximo; Philia é amizade e afeto mútuo; Eros é amor romântico e desejo. São formas diferentes de falar do amor.","Pense em três laços: cuidado com todos (Ágape), amizade e parceria (Philia), e amor romântico (Eros).","Explique Ágape, Philia e Eros.",[],"Ágape: benevolência; Philia: amizade; Eros: amor romântico e desejo.","Diferencie as três formas de amor usando uma frase para cada uma."],
    [25,"Amizade, virtude e justiça","A amizade virtuosa envolve desejar o bem do outro. Ajudar um amigo não significa prejudicar terceiros ou abandonar a justiça e o respeito.","Se um amigo pede que você culpe outra pessoa por algo que ele fez, ajudar não significa mentir. Uma amizade boa também precisa de justiça.","Por que não devemos beneficiar um amigo prejudicando outras pessoas?",[],"Porque a amizade deve ser virtuosa e respeitosa; não devemos prejudicar terceiros.","Explique como justiça e respeito fazem parte de uma amizade verdadeira."],
    [26,"Aristóteles e a amizade","Aristóteles dedicou parte importante de sua reflexão ética à amizade, especialmente na obra Ética a Nicômaco.","Imagine um livro que ensina a pensar sobre como viver bem. Aristóteles dedicou parte de sua obra à amizade.","Qual filósofo escreveu sobre a amizade na Ética a Nicômaco?",["Aristóteles","Sócrates","Montaigne"],"Aristóteles","Aristóteles é o autor associado à obra mencionada."],
    [27,"Amizade e vida feliz","A questão relaciona a amizade à felicidade. Para Aristóteles, a amizade é importante para uma vida humana completa e não é apenas uma vantagem material.","Você pode ter brinquedos e jogos, mas ainda sentir falta de alguém com quem compartilhar. A amizade é importante para uma vida feliz.","Qual filósofo considera a amizade importante para a felicidade?",["Aristóteles","La Boétie","Platão"],"Aristóteles","A questão associa essa concepção a Aristóteles."],
    [28,"Agradável, bom e útil","Agradável é aquilo que causa prazer; útil é aquilo que serve como meio para alcançar um objetivo; bom é aquilo que possui valor e pode ser buscado por si mesmo.","Um suco gostoso é agradável; um copo é útil para beber; algo bom tem valor. As palavras descrevem aspectos diferentes.","Explique a diferença entre agradável, bom e útil.",[],"Agradável: causa prazer; bom: possui valor; útil: serve como meio para um objetivo.","Dê um exemplo simples para cada conceito."],
    [29,"Amizade: ter provado sal juntos","A expressão “ter provado sal juntos” representa experiências compartilhadas ao longo do tempo. A convivência ajuda a construir confiança e amizade verdadeira.","É como dizer que duas pessoas passaram por muitos momentos lado a lado. A confiança cresce com convivência e experiências compartilhadas.","O que significa “ter provado sal juntos”?",["Compartilhar experiências ao longo do tempo, construindo confiança.","Comer a mesma comida uma única vez.","Concordar sempre em tudo."],"Compartilhar experiências ao longo do tempo, construindo confiança.","A expressão simboliza convivência e experiências partilhadas."]
  ];
  const root = document.getElementById('phi-final-cards');
  if (!root) return;
  const norm = s => (s || '').toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();
  const key = 'guflix-filosofia-v3';
  let state = {};
  try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
  const el = (tag, cls, value) => { const n = document.createElement(tag); if (cls) n.className = cls; if (value !== undefined) n.textContent = value; return n; };
  function visual(n, title, icon) {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 230"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#45323b"/><stop offset="1" stop-color="#202d39"/></linearGradient></defs><rect width="720" height="230" rx="20" fill="url(#bg)"/><circle cx="115" cy="115" r="76" fill="#f0bd8d" opacity=".17"/><text x="115" y="143" text-anchor="middle" font-size="78">'+icon+'</text><text x="220" y="76" fill="#f0bd8d" font-family="Arial" font-size="16" font-weight="700">PISTA VISUAL · QUESTÃO '+n+'</text><text x="220" y="119" fill="#fff" font-family="Arial" font-size="25" font-weight="700">'+title.replace(/[&<>]/g,'')+'</text><text x="220" y="162" fill="#ddd" font-family="Arial" font-size="16">Observe · pense · escolha</text><path d="M220 184h430" stroke="#fff" stroke-opacity=".25" stroke-width="2"/></svg>';
    const img = el('img','philo-visual-image'); img.width = 720; img.height = 230; img.alt = 'Ilustração simbólica: ' + title; img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); return img;
  }
  const icons = ['🕵️','🏫','🍕','🍦','🌱','🧮','🦸','🛤️','🎚️','📏','🌤️','⏳','🛍️','🧘','🌌','🐕','🌊','🚦','🕊️','🧭','📐','👀','❤️','💞','🤝','📚','👫','🎁','🧂'];
  const keywords = {9:['coragem','covardia','imprudencia'],22:['sensacao','estimulos','emocao','reacao','sentimento'],24:['agape','philia','eros','amizade','romantico'],25:['amizade','prejudicar','justica','respeito'],28:['agradavel','util','bom','prazer','objetivo'],29:['experiencias','convivencia','tempo','confianca']};
  function shuffledOptions(options) {
    const shuffled = [...options];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }
    return shuffled;
  }
  function evaluate(n, value, feedback) {
    const text = norm(value), terms = keywords[n] || [], hits = terms.filter(k => text.includes(norm(k)));
    const ok = text.length >= 35 && (terms.length ? hits.length >= Math.min(2,terms.length) : text.length >= 55);
    feedback.classList.toggle('is-good', ok);
    feedback.textContent = !text ? 'Escreva uma resposta antes de avaliar.' : ok
      ? 'Sua resposta inclui ideias-chave. Confira se explicou o conceito com suas palavras e deu uma justificativa. Esta é uma pista automática, não uma correção completa do significado.'
      : 'Ainda faltam ideias importantes. Releia a analogia e tente explicar com suas palavras, incluindo os conceitos principais e um exemplo.';
  }
  function render() {
    root.replaceChildren();
    items.forEach(q => {
      const [n,title,lesson,analogy,prompt,options,answer,explanation] = q;
      const card = el('article','philo-study-card');
      const heading = el('h3', '', title);
      heading.id = 'phi-questao-' + n;
      heading.tabIndex = -1;
      const head = el('div','philo-card-head'); head.append(el('span','philo-number','QUESTÃO '+n),heading); card.append(head);
      card.append(el('p','philo-explanation',lesson));
      const tip = el('aside','philo-analogy'); tip.append(el('strong','','💡 DICA PARA LEMBRAR'),el('p','',analogy)); card.append(tip);
      const fig = el('figure','philo-visual'); fig.append(visual(n,title,icons[n-1]),el('figcaption','', 'Imagem-conceito para ajudar a lembrar da questão '+n+'.')); card.append(fig);
      const quiz = el('div','philo-quick-check philo-visual-quiz'); quiz.append(el('strong','','🎯 DESAFIO VISUAL'),el('p','philo-prompt',prompt));
      const result = el('p','philo-result');
      result.setAttribute('role', 'status');
      if (options.length) {
        shuffledOptions(options).forEach((option) => {
          const label = el('label','philo-option'), input = el('input'); input.type='radio'; input.name='visual-'+n; input.value=option;
          label.append(input,document.createTextNode(option)); quiz.append(label);
        });
        const btn = el('button','philo-eval-btn','Conferir resposta'); btn.type='button';
        btn.onclick = () => {
          const chosen = quiz.querySelector('input:checked');
          if (!chosen) { result.textContent='Escolha uma alternativa.'; return; }
          const ok = norm(chosen.value) === norm(answer);
          result.textContent = ok ? 'Muito bem! Você identificou a ideia principal.' : 'Ainda não. Volte à explicação e à analogia e tente novamente.';
          result.classList.toggle('is-good',ok);
        };
        quiz.append(btn);
      } else {
        const area = el('textarea','philo-writing'); area.rows=3; area.placeholder='Escreva com suas palavras...'; area.value=state['draft-'+n] || '';
        const btn = el('button','philo-eval-btn','Avaliar minha resposta'); btn.type='button';
        btn.onclick = () => { state['draft-'+n]=area.value; save(); evaluate(n, area.value, result); };
        quiz.append(area,btn);
      }
      quiz.append(result); card.append(quiz);
      const reveal = el('details','philo-answer-reveal'); reveal.append(el('summary','','Ver resposta de referência'),el('p','philo-answer',answer));
      if (explanation) reveal.append(el('p','',explanation));
      card.append(reveal); root.append(card);
    });
  }
  function review() {
    const host=document.getElementById('phi-final-review'); if(!host)return;
    const blocks=[
      ['Ética e moral','Moral reúne costumes e normas sociais. Ética é a reflexão crítica sobre como devemos agir.'],
      ['Correntes éticas','Utilitarismo considera consequências e bem-estar coletivo. A ética das virtudes observa caráter e hábitos. Kant destaca dever e princípios universais.'],
      ['Felicidade na filosofia antiga','Hedonismo associa felicidade ao prazer. Epicuro recomenda desejos moderados e tranquilidade. Aristóteles relaciona felicidade à virtude e à vida bem vivida.'],
      ['Epicuro e estoicismo','Epicuro procura afastar medos e desejos vazios. Os estoicos, como Sêneca, destacam Logos, razão e orientação das paixões.'],
      ['Razão, emoções e sentimentos','Sensação recebe estímulos; emoção é uma reação; sentimento tende a durar mais. Hume destaca paixões; Kant enfatiza razão moral.'],
      ['Amor e amizade','Ágape é benevolência; Philia é amizade; Eros é amor romântico e desejo. A amizade virtuosa envolve convivência, confiança e desejar o bem do outro.']
    ];
    host.replaceChildren(...blocks.map(([h,p])=>{const b=el('section','philo-review-block');b.append(el('h3','',h),el('p','',p));return b;}));
  }
  function finalQuiz() {
    const host=document.getElementById('phi-final-questions'); if(!host)return;
    host.replaceChildren();
    const storageNotice = el('p', 'philo-storage-note');
    storageNotice.hidden = true;
    const showStorageError = message => {
      storageNotice.hidden = false;
      storageNotice.textContent = message;
    };
    storageNotice.setAttribute('role', 'status');
    host.before(storageNotice);
    items.forEach(q=>{
      const [n,title,, ,prompt,options]=q;
      const fieldName = 'final-' + n;
      const storageKey = key + ':' + fieldName;
      let saved = '';
      try { saved = localStorage.getItem(storageKey) ?? ''; }
      catch { showStorageError('O navegador bloqueou o acesso às respostas salvas.'); }
      const saveAnswer = (value) => {
        try { localStorage.setItem(storageKey, value); }
        catch { showStorageError('Não foi possível salvar esta resposta neste navegador.'); }
      };
      const box = el('fieldset', 'philo-final-item');
      const legend = el('legend', '', 'Questão '+n+' — '+title);
      legend.tabIndex = -1;
      box.append(legend, el('p', '', prompt));
      if(options.length){
        shuffledOptions(options).forEach(option => {
          const label = el('label', 'philo-option');
          const input = el('input');
          input.type = 'radio';
          input.name = fieldName;
          input.value = option;
          input.checked = saved === option;
          input.addEventListener('change', () => saveAnswer(input.value));
          label.append(input, document.createTextNode(option));
          box.append(label);
        });
      }else{
        const area = el('textarea', 'philo-writing');
        area.rows = 3;
        area.placeholder = 'Escreva sua resposta...';
        area.name = fieldName;
        area.value = saved;
        area.addEventListener('input', () => saveAnswer(area.value));
        box.append(area);
        const feedback = el('p', 'philo-result');
        feedback.setAttribute('role', 'status');
        const btn = el('button', 'philo-eval-btn', 'Avaliar resposta escrita');
        btn.type = 'button';
        btn.onclick = () => evaluate(n, area.value, feedback);
        box.append(btn, feedback);
      }
      host.append(box);
    });
    const resume = document.getElementById('phi-continue-quiz');
    const resumeStatus = document.getElementById('phi-continue-status');
    const shortcuts = document.querySelector('.philo-shortcuts');
    resume.onclick = async () => {
      // Wait for text above the quiz to settle before measuring the destination.
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const unanswered = Array.from(host.querySelectorAll('.philo-final-item')).find(box => {
        const writing = box.querySelector('textarea');
        return writing ? !writing.value.trim() : !box.querySelector('input:checked');
      });
      resumeStatus.textContent = unanswered ? '' : 'Você já respondeu às 29 questões.';
      if (unanswered) {
        const legend = unanswered.querySelector('legend');
        const stickyTop = parseFloat(getComputedStyle(shortcuts).top);
        const clearance = stickyTop + shortcuts.getBoundingClientRect().height + 24;
        legend.focus({ preventScroll: true });
        const positionTitle = () => window.scrollTo({
          top: window.scrollY + legend.getBoundingClientRect().top - clearance,
          behavior: 'instant',
        });
        positionTitle();
        requestAnimationFrame(() => {
          if (document.activeElement === legend && legend.getBoundingClientRect().top < clearance - 1) {
            positionTitle();
          }
        });
      }
    };
    const submit=el('button','philo-submit','Corrigir questionário objetivo');submit.type='button';
    const score=el('div','philo-score');
    score.setAttribute('role', 'status');
    submit.onclick=()=>{
      let total=0,correct=0,blank=0;
      items.forEach(q=>{const [n,,,,,options,answer]=q;if(!options.length)return;total++;const chosen=host.querySelector('input[name="final-'+n+'"]:checked');if(!chosen)blank++;else if(norm(chosen.value)===norm(answer))correct++;});
      score.textContent='Resultado objetivo: '+correct+' de '+total+' questões. '+(blank?blank+' ainda não respondidas. ':'')+'As respostas discursivas precisam ser revistas pelo professor; a checagem automática é apenas uma orientação.';
    };
    host.append(submit,score);
  }
  function setupShortcuts() {
    const nav = document.querySelector('.philo-shortcuts');
    const form = nav.querySelector('form');
    const select = form.querySelector('select');
    const jumpTo = (id) => {
      const heading = document.getElementById(id);
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: 'instant' });
    };
    items.forEach(([number, title]) => {
      const option = el('option', '', number + ' — ' + title);
      option.value = 'phi-questao-' + number;
      select.append(option);
    });
    nav.querySelectorAll('[data-philo-target]').forEach(button => {
      button.onclick = () => jumpTo(button.dataset.philoTarget);
    });
    form.onsubmit = (event) => {
      event.preventDefault();
      jumpTo(select.value);
    };
  }
  render(); review(); finalQuiz(); setupShortcuts();
})();