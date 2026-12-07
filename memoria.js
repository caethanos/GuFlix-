(() => {
  const get = id => document.getElementById(id);
  const dialog = get('memory-dialog');
  const panel = get('memory-panel');
  const select = get('memory-track');
  const list = get('memory-episodes');
  const agenda = get('memory-agenda');
  const tracks = {
    geoN: ['Geografia_Regiao_Norte', 'Região Norte', 'Jardim amazônico'],
    geoNE: ['Geografia_Regiao_Nordeste', 'Região Nordeste', 'Galeria do Nordeste'],
    geoCO: ['Geografia_Regiao_Centro_Oeste', 'Centro-Oeste', 'Pátio do Centro-Oeste'],
    geo: ['Geografia_Brasil', 'Regiões do Brasil', 'Salão das regiões'],
    phi: ['Filosofia_Etica', 'Filosofia', 'Biblioteca das ideias'],
    'phi-final': [null, 'Trabalho de Filosofia', 'Sala do trabalho final'],
    u5: ['U05_Salud', 'Saúde e bem-estar', 'Sala do bem-estar'],
    u6: ['U06_Finanzas', 'Finanças', 'Tesouraria'],
    eng: ['English_Chapter6', 'Inglês', 'Sala dos relatos']
  };
  const key = 'guflix-memoria-v1';
  const intervals = [1, 3, 7, 14, 30];
  const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeStyle: 'short' });
  const entries = new Map(Object.entries(tracks).flatMap(([track, [unit, title, location]]) => {
    const items = track === 'phi-final' ? philosophyStudy : questions.filter(q => q.unit === unit);
    return items.map((item, index) => [track + '/' + item.id, {
      ...item, ...writtenAdaptations[item.id], track, index, trackTitle: title, location
    }]);
  }));
  let currentId;
  let scheduled;
  let storageAvailable = true;
  let records = read();

  function read() {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  }

  function save(patch) {
    const latest = storageAvailable ? read() : records;
    records = { ...latest, [currentId]: { ...latest[currentId], ...patch } };
    try {
      localStorage.setItem(key, JSON.stringify(records));
    } catch {
      storageAvailable = false;
      get('memory-storage').hidden = false;
      get('memory-dialog-storage').hidden = false;
    }
  }

  function node(tag, content, className) {
    const element = document.createElement(tag);
    if (content) element.textContent = content;
    if (className) element.className = className;
    return element;
  }

  function button(label, action, primary = false) {
    const element = node('button', label, primary ? 'primary-button' : 'memory-choice');
    element.type = 'button';
    element.onclick = action;
    return element;
  }

  function render() {
    list.replaceChildren();
    for (const [id, item] of entries) {
      if (item.track !== select.value) continue;
      const record = records[id];
      const status = record?.phase ? 'Retomar' : record?.complete ? 'Praticar novamente' : 'Estudar';
      const title = 'Estação ' + (item.index + 1) + ' · ' + item.title;
      const card = button(title, () => open(id, false));
      card.append(node('small', status));
      list.append(card);
    }
    agenda.replaceChildren();
    const pending = Object.entries(records).filter(([id, r]) =>
      entries.has(id) && (r.phase || (r.complete && r.dueAt))).sort((a, b) =>
      Number(Boolean(b[1].phase)) - Number(Boolean(a[1].phase)) || a[1].dueAt - b[1].dueAt);
    if (!pending.length) agenda.append(node('p', 'As revisões aparecem aqui após a primeira resposta escrita e a autoavaliação.'));
    const now = Date.now();
    for (const [id, r] of pending) {
      const item = entries.get(id);
      const status = r.phase ? 'Retomar atividade' : r.dueAt <= now ? 'Revisar agora' : 'Próxima revisão em ' + date.format(r.dueAt);
      const card = button(item.title, () => open(id, r.phase ? r.scheduled : r.dueAt <= Date.now()));
      card.append(node('small', item.trackTitle + ' · ' + status));
      agenda.append(card);
    }
  }

  function open(id, isDue) {
    currentId = id;
    const record = records[id];
    scheduled = record?.phase ? record.scheduled : isDue;
    if (record?.phase) {
      show(record.phase);
    } else if (scheduled) {
      save({ phase: 'write', scheduled: true, draft: '' });
      show('write');
    } else {
      show('study');
    }
    dialog.showModal();
    get('memory-stage').focus();
  }

  function questionText(item) {
    return item.written || item.question;
  }

  function show(phase) {
    const item = entries.get(currentId);
    const record = records[currentId];
    const label = get('memory-stage');
    label.textContent = {
      study: '1 de 2 · Revisão com material',
      write: scheduled ? 'Revisão espaçada · Responda de memória' : '2 de 2 · Responda de memória',
      feedback: 'Compare sua resposta'
    }[phase];
    panel.replaceChildren();
    const prompt = node('p', questionText(item), 'question');
    prompt.id = 'memory-prompt';
    if (phase !== 'write') panel.append(node('h3', item.title));
    if (phase === 'study') {
      panel.append(node('p', item.location + ' · Estação ' + (item.index + 1), 'eyebrow'));
      const visual = findStudyVisual(item);
      if (visual) panel.append(buildVisual(visual));
      if (item.image) {
        const image = node('img');
        image.src = item.image;
        image.alt = item.imageAlt || item.title;
        const figure = node('figure', '', 'lesson-visual');
        figure.append(image, node('figcaption', item.imageCaption));
        panel.append(figure);
      }
      const object = visual ? visual.object : 'um cartão com “' + item.title + '”';
      const cue = 'Imagine ' + object + ' nesta estação. Aponte mentalmente para o objeto e explique a relação dele com o tema.';
      const details = node('details', '', 'memory-cue');
      details.append(node('summary', 'Explorar a estação'), node('p', cue));
      panel.append(details, node('p', item.lesson));
      for (const extra of [item.lessonExample, item.lessonTranslation, item.source]) {
        if (extra) panel.append(node('p', extra, 'lesson-source'));
      }
      panel.append(node('h4', 'Pergunta de revisão'), prompt);
      if (item.promptPt) panel.append(node('p', item.promptPt, 'translation'));
      if (!item.written && item.options) {
        const options = node('div', '', 'memory-options');
        const result = node('p');
        result.setAttribute('role', 'status');
        for (const [text, correct, translation] of item.options) {
          options.append(button(text + (translation ? ' · ' + translation : ''), () => {
            result.textContent = (correct ? 'Correto. ' : 'Releia e tente identificar o conceito. ') +
              (correct ? item.explanation : item.tip || '');
          }));
        }
        panel.append(options, result);
      }
      panel.append(button('Responder por escrito', () => {
        save({ phase: 'write', draft: '', scheduled: false });
        show('write');
      }, true));
    }
    if (phase === 'write') {
      panel.append(prompt);
      if (item.promptPt) panel.append(node('p', item.promptPt, 'translation'));
      const form = node('form');
      const field = node('textarea');
      const error = node('p', '', 'memory-error');
      error.setAttribute('role', 'alert');
      field.setAttribute('aria-label', 'Sua resposta escrita');
      field.setAttribute('aria-describedby', 'memory-prompt');
      field.rows = 5;
      field.value = record?.draft || '';
      field.oninput = () => save({ draft: field.value });
      const submit = node('button', 'Entregar e conferir', 'primary-button');
      submit.type = 'submit';
      form.append(field, error, submit);
      form.onsubmit = event => {
        event.preventDefault();
        const response = field.value.trim();
        if (!response) {
          error.textContent = 'Escreva sua resposta antes de entregar.';
          field.focus();
          return;
        }
        save({ phase: 'feedback', draft: response });
        show('feedback');
      };
      panel.append(form);
    }
    if (phase === 'feedback') {
      const option = item.options?.find(([, correct]) => correct);
      panel.append(prompt, node('h4', 'Sua resposta'), node('p', record.draft, 'memory-response'),
        node('h4', 'Resposta de referência'), node('p', item.model || option?.[0]),
        node('p', item.explanation), node('p', 'Compare as ideias e os termos essenciais antes de marcar como foi.'));
      panel.append(button('Preciso rever', () => finish(false)), button('Lembrei dos pontos essenciais', () => finish(true), true));
    }
    if (dialog.open) label.focus();
  }

  function finish(recalled) {
    const previous = records[currentId];
    const first = !previous.complete;
    const step = recalled ? (scheduled ? previous.step + 1 : previous.step ?? 0) : 0;
    let dueAt = previous.dueAt;
    if (first || scheduled || !recalled) {
      const due = new Date();
      if (intervals[step]) due.setDate(due.getDate() + intervals[step]);
      dueAt = intervals[step] ? due.getTime() : null;
    }
    save({ step, dueAt, phase: null, scheduled: false, complete: true, lastAnswer: previous.draft, draft: '' });
    dialog.close();
    const record = records[currentId];
    get('memory-status').textContent = record.dueAt
      ? 'Resposta registrada. Próxima revisão em ' + date.format(record.dueAt) + '.'
      : 'Resposta registrada. Ciclo de repetição espaçada concluído.';
  }

  for (const [track, [, title, location]] of Object.entries(tracks)) {
    const option = node('option', title + ' · ' + location);
    option.value = track;
    select.append(option);
  }
  select.onchange = render;
  for (const [track, section] of [
    ['phi', 'filosofia'], ['geoN', 'geografia-norte'], ['geoNE', 'geografia-nordeste'],
    ['geoCO', 'geografia-centro-oeste'], ['geo', 'geografia']
  ]) {
    const link = node('a', 'Praticar no castelo', 'memory-course-link');
    link.href = '#memoria';
    link.onclick = () => {
      select.value = track;
      render();
      select.focus({ preventScroll: true });
    };
    document.querySelector('#' + section + ' .section-heading > div').append(link);
  }
  get('memory-close').onclick = () => dialog.close();
  dialog.addEventListener('close', () => {
    panel.replaceChildren();
    render();
    select.focus();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !dialog.open) {
      if (storageAvailable) records = read();
      render();
    }
  });
  render();
})();
