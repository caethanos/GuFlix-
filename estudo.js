(() => {
  const byId = id => document.getElementById(id);
  const catalog = buildStudyCatalog();
  const storageKey = 'guflix-estudo-guiado-v1';
  const day = 24 * 60 * 60 * 1000;
  const intervals = [1, 3, 7, 14, 30];
  const format = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  let saved = {};
  let area = 'geo';
  let track = catalog[0];
  let active;
  let followUp = false;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    byId('study-storage').hidden = false;
  }
  if (catalog.some(entry => entry.id === saved.track && entry.area === 'geo')) {
    track = catalog.find(entry => entry.id === saved.track);
  }

  function el(tag, text, classes) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (classes) item.className = classes;
    return item;
  }

  function action(text, handler, classes = 'primary-button') {
    const item = el('button', text, classes);
    item.type = 'button';
    item.onclick = handler;
    return item;
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      byId('study-storage').hidden = false;
    }
  }

  function progress(module) {
    saved.modules ||= {};
    return saved.modules[module.id] ||= {
      stage: 'learn', lesson: 0, check: 0, draft: '', done: false
    };
  }

  function chooseArea(nextArea) {
    area = nextArea;
    track = catalog.find(entry => entry.area === area && entry.id === saved.track)
      || catalog.find(entry => entry.area === area);
    active = undefined;
    for (const item of document.querySelectorAll('[data-area]')) {
      item.setAttribute('aria-pressed', String(item.dataset.area === area));
    }
    byId('study-extras').hidden = area !== 'extras';
    byId('estudo').hidden = area === 'extras';
    byId('legacy-xp').hidden = area !== 'extras';
    byId('study-stars').hidden = area === 'extras';
    const philosophyModule = byId('phi-final-module');
    if (philosophyModule) philosophyModule.hidden = area !== 'phi';
    if (area === 'phi') {
      byId('study-map').hidden = true;
      byId('study-player').hidden = true;
      byId('study-agenda').hidden = true;
      byId('study-title').textContent = 'Filosofia';
      byId('study-intro').textContent = '29 questões em pequenas etapas: entenda, visualize, responda e revise.';
      return;
    }
    if (track) renderMap();
  }

  function renderStars() {
    const stars = Object.values(saved.modules || {}).filter(module => module.done).length;
    byId('study-stars').textContent = '★ ' + stars;
    byId('study-stars').setAttribute('aria-label', stars + ' estrelas conquistadas');
  }

  function renderMap() {
    byId('study-map').hidden = false;
    byId('study-agenda').hidden = false;
    byId('study-player').hidden = true;
    renderStars();
    byId('study-title').textContent = area === 'geo' ? 'Geografia' : 'Filosofia';
    byId('study-intro').textContent = area === 'geo'
      ? 'Explore o Brasil, revise o que aprendeu e complete o desafio para liberar o próximo módulo.'
      : 'Uma ideia por vez. Use situações do dia a dia, pistas do castelo e desafios curtos.';
    byId('study-emblem').textContent = track.icon;
    byId('study-map').hidden = false;
    byId('study-player').hidden = true;
    const tracks = catalog.filter(entry => entry.area === area);
    const trackList = byId('study-tracks');
    trackList.hidden = tracks.length < 2;
    trackList.replaceChildren(...tracks.map(entry => {
      const button = action(entry.title, () => {
        track = entry;
        saved.track = entry.id;
        persist();
        renderMap();
        [...trackList.children].find(child => child.getAttribute('aria-pressed') === 'true')?.focus();
      }, 'study-tab');
      button.setAttribute('aria-pressed', String(entry === track));
      return button;
    }));
    byId('study-map-title').textContent = track.title;
    const done = track.modules.filter(module => progress(module).done).length;
    byId('study-track-progress').textContent = done + ' de ' + track.modules.length + ' concluídos';
    const modules = byId('study-modules');
    modules.replaceChildren();
    track.modules.forEach((module, index) => {
      const state = progress(module);
      const locked = index > 0 && !progress(track.modules[index - 1]).done;
      const card = action('', () => {
        active = module;
        followUp = false;
        if (state.done) state.stage = 'done';
        renderPlayer();
      }, 'study-module');
      card.disabled = locked;
      card.append(
        el('span', state.done ? '✓ Concluído' : locked ? '🔒 Bloqueado' : 'Módulo ' + (index + 1), 'study-card-status'),
        el('strong', module.name),
        el('small', locked ? 'Conclua o módulo anterior'
          : state.done ? 'Ver resultado' : module.lessons.length + ' estações · ' + (state.lesson || state.stage !== 'learn' ? 'Retomar' : 'Começar'))
      );
      modules.append(card);
    });
    renderAgenda();
  }

  function renderAgenda() {
    const pending = catalog.filter(entry => entry.area === area).flatMap(entry => entry.modules
      .filter(module => progress(module).dueAt)
      .map(module => ({ module, entry, state: progress(module) })))
      .sort((a, b) => a.state.dueAt - b.state.dueAt);
    byId('study-agenda').hidden = pending.length === 0;
    const root = byId('study-due');
    root.replaceChildren();
    for (const {module, entry, state} of pending) {
      const ready = Date.now() >= state.dueAt;
      const row = el('div', '', 'study-due-row');
      row.append(el('span', module.name), ready ? action('Revisar de memória', () => {
        track = entry;
        active = module;
        followUp = true;
        renderPlayer();
      }, 'study-tab') : el('small', format.format(state.dueAt)));
      root.append(row);
    }
  }

  function question(item) {
    return item.written || item.question;
  }

  function reference(item) {
    return item.model || item.options?.find(([,correct]) => correct)?.[0];
  }

  function lessonContent(root, item) {
    const visual = findStudyVisual(item);
    root.append(el('p', item.short || item.lesson, 'study-main-copy'));
    if (item.short) {
      const details = el('details', '', 'study-details');
      details.append(el('summary', 'Veja a explicação completa'), el('p', item.lesson));
      root.append(details);
    }
    if (item.lessonExample) {
      const example = el('div', '', 'study-example');
      example.append(el('strong', 'Veja na prática'), el('p', item.lessonExample));
      root.append(example);
    }
    if (visual) root.append(buildVisual(visual));
    if (item.image) {
      const figure = el('figure', '', 'lesson-visual');
      const image = el('img');
      image.src = item.image;
      image.alt = item.imageAlt || item.title;
      figure.append(image, el('figcaption', item.imageCaption));
      root.append(figure);
    }
    const cue = el('details', '', 'study-details');
    cue.append(el('summary', 'Guardar para mais tarde'),
      el('p', 'Imagine ' + (visual?.object || 'um cartão com o nome “' + item.title + '”') +
        ' nesta sala. O que esse objeto ajuda você a lembrar? Diga em uma frase.'));
    root.append(cue);
    if (item.source) root.append(el('small', item.source, 'lesson-source'));
  }

  function showLearn(root, state, advance) {
    const item = active.lessons[state.lesson];
    lessonContent(root, item);
    const buttons = el('div', '', 'study-controls');
    if (state.lesson) buttons.append(action('Estação anterior', () => advance({lesson: state.lesson - 1}), 'study-link'));
    const last = state.lesson === active.lessons.length - 1;
    buttons.append(action(last ? 'Ir para a revisão' : 'Próxima estação', () => {
      advance(last ? {stage: 'review'} : {lesson: state.lesson + 1});
    }));
    root.append(buttons);
  }

  function showReview(root, advance) {
    const list = el('ul', '', 'study-review');
    for (const item of active.lessons) {
      const row = el('li');
      const details = el('details', '', 'study-details');
      details.append(el('summary', item.title), el('p', item.short || item.lesson));
      row.append(details);
      list.append(row);
    }
    const target = active.written;
    const written = el('details', '', 'study-details');
    written.append(el('summary', 'Preparar a resposta escrita'), el('p', question(target)), el('p', reference(target)));
    root.append(el('p', 'Tente explicar cada ideia. Abra a estação se precisar conferir.'), list, written);
    const controls = el('div', '', 'study-controls');
    controls.append(action('Rever estações', () => advance({stage: 'learn', lesson: 0}), 'study-link'),
      action('Começar o desafio', () => advance({stage: 'check', check: 0})));
    root.append(controls);
  }

  function showCheck(root, state, advance) {
    const item = active.checks[state.check];
    root.append(el('p', item.question, 'study-main-copy'));
    const choices = el('div', '', 'study-choices');
    const feedback = el('p', '', 'study-feedback');
    feedback.setAttribute('role', 'status');
    // Rotate the source order consistently so that position does not signal the answer.
    const offset = (state.check + active.name.length) % item.options.length;
    for (const [text, correct] of [...item.options.slice(offset), ...item.options.slice(0, offset)]) {
      const answer = action(text, () => {
        feedback.textContent = correct ? 'Acertou! ' + item.explanation : 'Tente de novo. ' + item.tip;
        feedback.className = 'study-feedback ' + (correct ? 'study-correct' : 'study-try');
        answer.classList.add(correct ? 'study-choice-correct' : 'study-choice-wrong');
        answer.disabled = true;
        if (!correct) return;
        for (const choice of choices.children) choice.disabled = true;
        const last = state.check === active.checks.length - 1;
        const next = action(last ? 'Responder por escrito' : 'Próxima pergunta', () =>
          advance(last ? {stage: 'write'} : {check: state.check + 1}));
        root.append(next);
        next.focus();
      }, 'study-choice');
      choices.append(answer);
    }
    root.append(choices, feedback);
  }

  function showWrite(root, state, advance) {
    const prompt = el('p', question(active.written), 'study-main-copy');
    prompt.id = 'study-prompt';
    const form = el('form');
    const field = el('textarea');
    field.setAttribute('aria-label', 'Sua resposta');
    field.setAttribute('aria-describedby', 'study-prompt');
    field.rows = 5;
    const fieldKey = followUp ? 'dueDraft' : 'draft';
    field.value = state[fieldKey] || '';
    field.oninput = () => {
      state[fieldKey] = field.value;
      persist();
    };
    const error = el('p', '', 'memory-error');
    error.setAttribute('role', 'alert');
    const submit = el('button', 'Entregar resposta', 'primary-button');
    submit.type = 'submit';
    form.append(field, error, submit);
    form.onsubmit = event => {
      event.preventDefault();
      if (!field.value.trim()) {
        error.textContent = 'Escreva uma resposta para continuar.';
        field.focus();
        return;
      }
      advance(followUp ? {dueFeedback: true} : {stage: 'feedback'});
    };
    root.append(prompt, form);
  }

  function showFeedback(root, state, advance) {
    const target = active.written;
    root.append(el('p', question(target), 'study-main-copy'),
      el('h3', 'Sua resposta'), el('p', followUp ? state.dueDraft : state.draft, 'memory-response'),
      el('h3', 'Resposta de referência'), el('p', reference(target)),
      el('p', 'Confira as ideias principais. Você pode usar suas próprias palavras.'));
    if (target.explanation) root.append(el('p', target.explanation));
    const controls = el('div', '', 'study-controls');
    controls.append(action('Quero tentar de novo', () => {
      advance(followUp ? {dueFeedback: false} : {stage: 'write'});
    }, 'study-link'), action('Conferi minha resposta', () => {
      const step = followUp ? state.interval + 1 : 0;
      advance({
        done: true, stage: 'done', interval: step,
        doneAt: state.doneAt || Date.now(),
        dueAt: intervals[step] ? Date.now() + intervals[step] * day : null,
        dueFeedback: false, dueDraft: ''
      }, true);
    }));
    root.append(controls);
  }

  function showDone(root, state) {
    const index = track.modules.indexOf(active);
    const next = track.modules[index + 1];
    root.append(el('p', 'Você completou os exercícios e conferiu sua resposta escrita.', 'study-main-copy'));
    if (state.dueAt) {
      const timing = state.interval === 0 ? 'Primeira revisão em 24 horas: ' : 'Próxima revisão: ';
      root.append(el('p', timing + format.format(state.dueAt) + '.'));
    }
    if (next) {
      root.append(action('Ir para ' + next.name, () => {
        active = next;
        renderPlayer();
      }));
    } else {
      root.append(action('Voltar às trilhas', renderMap));
    }
  }

  function renderPlayer() {
    byId('study-map').hidden = true;
    byId('study-agenda').hidden = true;
    byId('study-player').hidden = false;
    const root = byId('study-body');
    const state = progress(active);
    const stage = followUp ? (state.dueFeedback ? 'feedback' : 'write') : state.stage;
    const stages = {
      learn: ['Estudar · ' + (state.lesson + 1) + '/' + active.lessons.length, active.lessons[state.lesson]?.title],
      review: ['Revisar', active.name],
      check: ['Desafio · ' + (state.check + 1) + '/' + active.checks.length, 'Escolha sua resposta'],
      write: [followUp ? 'Revisão espaçada' : 'Desafio final', 'Responda de memória'],
      feedback: ['Correção', 'Compare sua resposta'],
      done: ['★ Estrela conquistada · Módulo concluído', active.name]
    };
    const [label, title] = stages[stage];
    byId('study-step-count').textContent = label;
    byId('study-step-title').textContent = title;
    root.replaceChildren();
    const advance = (patch, completed = false) => {
      Object.assign(state, patch);
      persist();
      if (completed) renderStars();
      if (completed && followUp) {
        followUp = false;
        renderMap();
        return;
      }
      renderPlayer();
    };
    const screens = { learn: showLearn, review: (body, _, update) => showReview(body, update),
      check: showCheck, write: showWrite, feedback: showFeedback, done: showDone };
    screens[stage](root, state, advance);
    byId('study-step-title').focus({ preventScroll: true });
    byId('study-player').scrollIntoView({ block: 'start' });
  }

  for (const choice of document.querySelectorAll('[data-area]')) {
    choice.onclick = () => chooseArea(choice.dataset.area);
  }
  byId('study-back').onclick = renderMap;
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !byId('study-map').hidden) renderAgenda();
  });
  window.addEventListener('focus', () => {
    if (!byId('study-map').hidden) renderAgenda();
  });
  chooseArea('geo');
})();
