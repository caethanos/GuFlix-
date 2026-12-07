# Guflix

Plataforma estática de aprendizagem de idiomas com trilhas gamificadas:

- **Unidade 05 — Saúde e bem-estar**: saúde, estresse, relaxamento, diminutivos e alimentação.
- **Unidade 06 — Finanças**: 50 questões de revisão sobre trueque, evolução do dinheiro, moedas digitais, câmbio, poupança e juros.
- **Inglês — Capítulo 6**: Past Continuous, Simple Past, when/while e adjetivos de emoção.
- **Filosofia — Ética**: ética e moral, Platão, Aristóteles, filosofias helenísticas, Kant, utilitarismo, bioética e Habermas.

A trilha de Filosofia foi elaborada a partir do capítulo de Ética fornecido. A revisão de Finanças reúne as 50 questões em uma sequência contínua. Cada episódio começa com uma explicação em português e um exemplo no idioma estudado, com tradução. Em seguida, a atividade apresenta enunciado e alternativas no idioma estudado, acompanhados da tradução em português e de uma dica. Os erros entram em uma fila de revisão espaçada com intervalos crescentes de 1, 3, 7, 14 e 30 dias; a fila também permite praticar antes da data sugerida. O progresso e a memória de revisão ficam salvos no navegador do estudante (`localStorage`).

## Publicar no GitHub Pages

Envie `index.html`, `styles.css`, `pedagogy.js`, `finance-extra.js`, `app.js` e `README.md` para a raiz do repositório. Em **Settings → Pages**, selecione **Deploy from a branch**, escolha a branch principal e a pasta `/ (root)`.

Não há servidor ou etapa de build. As fontes usam Google Fonts, com fontes locais de reserva.


## Geografia — regiões do Brasil

Foi adicionada a trilha **Geografia — Conhecendo as regiões do Brasil**, com 21 episódios baseados no material escolar enviado:

- **Capítulo 7 — Região Norte: Amazônia Viva**: aspectos gerais, clima equatorial, Floresta Amazônica, terra firme/várzea/igapó, bacias hidrográficas, evapotranspiração e economia.
- **Capítulo 8 — Um retrato do Nordeste do Brasil**: estados, população, formação histórica, sub-regiões, Sertão, Agreste e Rio São Francisco.
- **Capítulo 9 — Região Centro-Oeste: o coração do Brasil**: estados, Brasília, urbanização, Cerrado, Pantanal, bacias hidrográficas e agronegócio.

Cada episódio apresenta explicação, exemplo, dica, pergunta de múltipla escolha e justificativa. A trilha utiliza o mesmo sistema de progresso, XP e revisão espaçada das demais disciplinas.

### Arquivos do projeto

Envie todos estes arquivos para a raiz do repositório:

`index.html`, `styles.css`, `app.js`, `pedagogy.js`, `finance-extra.js`, `geography.js` e `README.md`.

Não há etapa de build. O `geography.js` deve ser carregado depois de `app.js`, `pedagogy.js` e `finance-extra.js`, como já configurado no `index.html`.


## Módulo exclusivo — Geografia: Região Norte

Criado o módulo **Região Norte do Brasil — Amazônia Viva**, separado da trilha geral de Geografia. São 28 episódios com explicação, dica, questão e justificativa, reunindo o capítulo 7 do livro didático (páginas 8–37) e as questões 1–10 do Trabalho de Recuperação Final. Temas: território e estados; clima; vegetação; terra firme, várzea e igapó; serapilheira; evapotranspiração e rios voadores; chuvas convectivas; relevo; rios e bacias; SAGA; Rio Hamza; povoamento indígena e colonial; ciclo da borracha; Amazônia Legal e Internacional; Transamazônica; Zona Franca de Manaus; mineração; sustentabilidade e conservação.


## Módulos exclusivos — Nordeste e Centro-Oeste

Foram acrescentados dois módulos separados, mantendo o módulo Região Norte:

- **Região Nordeste — Capítulo 8:** 20 episódios.
- **Região Centro-Oeste — Capítulo 9:** 30 episódios.

Cada episódio apresenta explicação, exemplo, dica, pergunta de múltipla escolha, resposta correta e justificativa. O conteúdo foi organizado a partir do livro didático Bernoulli (capítulos 8 e 9) e do Trabalho de Recuperação Final (questões 11 a 21). As questões discursivas foram adaptadas para múltipla escolha, preservando os assuntos avaliados.

### Publicação

Envie todos os arquivos deste ZIP para a raiz do repositório, substituindo os arquivos correspondentes e adicionando `geography-northeast.js` e `geography-centrewest.js`. Os dois novos scripts são carregados depois dos demais módulos de Geografia.


## Revisão direcionada — Região Centro-Oeste

A trilha do Centro-Oeste foi simplificada para acompanhar diretamente as questões 16 a 21 do Trabalho de Recuperação Final: vegetação, climas, povoamento, quatro bacias hidrográficas, verdadeiro/falso e associação entre estados e regiões. O módulo possui 9 atividades curtas, agrupadas nesses 6 tópicos. Conteúdo conferido com o capítulo 9 da apostila Bernoulli e com o enunciado do trabalho.


## Atualização Centro-Oeste (dezembro de 2026)
- Trilha alinhada às questões 16 a 21 do trabalho de Geografia.
- 15 atividades interativas com explicação antes da pergunta e comentário após cada resposta incorreta.
- Ilustrações incorporadas às explicações: Cerrado, Pantanal, construção de Brasília e hidrografia.
- Cada explicação mantém vocabulário geográfico e inclui referência ao conteúdo de estudo.
- Para publicar, envie todos os arquivos e imagens desta pasta ao mesmo diretório do site no Netlify/GitHub.

## Estudo guiado

Abra `index.html` na mesma pasta dos demais arquivos. O GuFlix abre em Geografia, com 107 estações em 21 módulos. Filosofia tem sete módulos com explicações curtas e atividades baseadas no Trabalho Final do 7º ano. Espanhol, Inglês e Finanças estão em **Outras trilhas**.

1. Estude uma estação por vez. Abra **Guardar para mais tarde** para ver a pista de memória.
2. Revise as ideias do módulo e leia a pergunta que será respondida por escrito.
3. Faça os exercícios objetivos, com correção imediata e nova tentativa em caso de erro.
4. Envie a resposta escrita de memória e confira a resposta de referência. Depois de confirmar a conferência, você ganha uma estrela e libera o próximo módulo da mesma trilha.
5. A primeira revisão escrita fica disponível em 24 horas. As seguintes são espaçadas em 3, 7, 14 e 30 dias.

A agenda, os rascunhos e o progresso ficam no navegador. Os módulos usam o conteúdo incorporado à plataforma. As explicações e os exercícios são recursos de estudo. O PDF digitalizado do Trabalho Final de Filosofia permanece no pacote de entrega original.

Para publicar, mantenha juntos o HTML, o CSS, todos os scripts e as imagens.
