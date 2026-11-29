// Stage 2: units 11–20 (Passaporte para Português 1, second part of A1).
// Sources: student's book photos (grammar pp. 72–73, 92–95, unit pages 76–101), workbook photos, Livro do Professor (answer keys).
// Loaded before the main script; index.html merges it into LESSONS / COURSE / VERBS at startup (search "stage 2").
// Chunk format = index.html LESSONS, plus hint / task / quiz2 / gram inline (stage 1 keeps them in extras.js).
// Choice questions: opts[0] is the right answer. Typing: { t: "w", q, a: [answers], en, why }.

const W2S = (pt, en, hint) => ({ pt, en, hint: hint || "" });
// same markup as index.html conj(): tap a row to hear it
const P2 = ["eu", "tu", "você / ele / ela", "nós", "vocês / eles / elas"], P2EN = ["I", "you", "you (formal) / he / she", "we", "you all / they"];
const P2RU = ["я", "ты", "вы / он / она", "мы", "вы / они"];
const cj2 = (forms, en, ru) => `<div class="conj">${forms.map((f, i) => f ? `<button class="conj-row" data-say="${P2[i].split(" / ").pop()} ${f}"><span class="pt">${P2[i]} ${f}</span><span class="en">${(ru ? P2RU : P2EN)[i]} ${en[i]}</span></button>` : "").join("")}</div>`;
const list2 = rows => `<ul>${rows.map(r => `<li>${r}</li>`).join("")}</ul>`;

const LESSONS2 = [
// ======================================================= U11
{
  id: "u11", num: "11", label: "Unidade 11 · pages 62–65", title: "Vou muito à praia",
  sub: "Free time, the verb ir, a + o = ao",
  source: "Passaporte para Português 1, Unidade 11 (pp. 62–65), Gramática p. 72",
  write: { task: "Escreva 3 frases sobre os seus tempos livres: o que adora, do que gosta e o que detesta fazer.", model: "Adoro ir à praia ao fim de semana. Gosto de ler e de ir ao cinema. Detesto ir às compras.", check: ["gostar <b>de</b>; adorar e detestar sem de", "ir <b>ao</b> / <b>à</b> / <b>às</b> + lugar", "verbos -ar: adoro, gosto, detesto"] },
  chunks: [
  {
    id: "gostos", title: "Free time: adoro, gosto, detesto", sub: "Exercises A–C, H · Gramática A",
    gram: "p. 72 · ex. A",
    explain: `
      <p>Four ways from “love it” to “hate it”. All are regular -ar verbs:</p>
      <ul>
        <li><span class="pt">Adoro ir à praia.</span> I love going to the beach.</li>
        <li><span class="pt">Gosto de ler.</span> I like reading. <b>gostar</b> always takes <b>de</b>.</li>
        <li><span class="pt">Não gosto de futebol.</span> I don't like football.</li>
        <li><span class="pt">Detesto ver televisão.</span> I hate watching TV.</li>
      </ul>
      <div class="hook"><div class="eyebrow">de only with gostar</div>
        <span class="pt">Gosto <b>de</b> cães.</span> but <span class="pt">Adoro cães. Detesto cães.</span> No <b>de</b> after adorar and detestar.
      </div>
      <p>Free-time phrases from the unit:</p>
      <ul>
        <li><span class="pt">ir à praia / ao cinema / ao ginásio / às compras</span> go to the beach / the cinema / the gym / shopping</li>
        <li><span class="pt">jogar ténis</span> play tennis · <span class="pt">ter um cão / um gato</span> have a dog / a cat</li>
        <li><span class="pt">passar férias no estrangeiro</span> spend holidays abroad · <span class="pt">passar as férias em casa</span> at home</li>
      </ul>
      <p><span class="pt">O meu dia preferido é o sábado.</span> My favourite day is Saturday. <span class="pt">preferido</span> agrees: <span class="pt">a minha comida preferida</span>.</p>
      <p><span class="pt">nem … nem</span> = neither … nor: <span class="pt">Não gosto nem de gatos nem de cães.</span></p>`,
    words: [W2S("Adoro ir à praia.", "I love going to the beach."), W2S("Detesto ver televisão.", "I hate watching TV."), W2S("jogar ténis", "play tennis"),
      W2S("passar férias no estrangeiro", "spend holidays abroad"), W2S("ter um cão", "have a dog"), W2S("a minha comida preferida", "my favourite food"), W2S("ir às compras", "go shopping")],
    links: [],
    hint: "adorar, detestar, jogar, passar: regular -ar (-o, -as, -a, -amos, -am). gostar DE, adorar / detestar without de.",
    quiz: [
      { q: "I hate watching TV:", opts: ["Detesto ver televisão.", "Detesto de ver televisão.", "Gosto de ver televisão."], why: "detestar has no de." },
      { q: "Eles ___ música clássica. (detestar)", opts: ["detestam", "detestem", "detestamos"], why: "eles → -am: detestam." },
      { q: "Nós também ___ ténis. (jogar)", opts: ["jogamos", "jogam", "jogas"], why: "nós → -amos." },
      { q: "Onde ___ as tuas férias? (tu, passar)", opts: ["passas", "passa", "passam"], why: "tuas → tu → passas." },
      { q: "A Sónia ___ animais. (adorar)", opts: ["adora", "adoro", "adoras"], why: "ela → adora." },
      { q: "“no estrangeiro” means…", opts: ["abroad", "at the beach", "at home"], why: "o estrangeiro = foreign countries." },
      { q: "A minha comida ___ é a italiana.", opts: ["preferida", "preferido", "preferidas"], why: "comida is feminine singular → preferida." },
    ],
    quiz2: [
      { t: "w", q: "Eu ___ ir à praia. (adorar)", a: ["adoro"], en: "I love going to the beach.", why: "eu → -o: adoro." },
      { t: "w", q: "A Rita ___ jazz. (detestar)", a: ["detesta"], en: "Rita hates jazz.", why: "ela → -a: detesta." },
      { t: "w", q: "Eles não ___ férias em casa. (passar)", a: ["passam"], en: "They don't spend holidays at home.", why: "eles → -am: passam." },
      { t: "w", q: "Gosto ___ comida italiana.", a: ["de"], en: "I like Italian food.", why: "gostar de." },
      { t: "w", q: "O contrário de adorar: ___", a: ["detestar"], why: "adorar ≠ detestar." },
      { q: "Qual é a frase errada?", task: "", opts: ["Adoro de cães.", "Gosto de cães.", "Detesto gatos."], why: "Só gostar tem de." },
    ]
  },
  {
    id: "ir", title: "The verb ir: vou, vais, vai", sub: "Exercise C · Gramática B",
    gram: "p. 72 · ex. B",
    explain: `
      <p><b>ir</b> = to go. It's irregular, learn it by heart:</p>
      ${cj2(["vou", "vais", "vai", "vamos", "vão"], ["go", "go", "goes", "go", "go"])}
      <ul>
        <li><span class="pt">Vou ao cinema com o Diogo.</span> I'm going to the cinema with Diogo.</li>
        <li><span class="pt">Quem vai ao ginásio?</span> Who's going to the gym?</li>
        <li><span class="pt">Vamos muito ao teatro.</span> We go to the theatre a lot.</li>
        <li><span class="pt">Eles não vão às compras.</span> They aren't going shopping.</li>
      </ul>
      <div class="hook"><div class="eyebrow">Don't mix up</div>
        <span class="pt">vai</span> (he goes) ≠ <span class="pt">vais</span> (you go) ≠ <span class="pt">vão</span> (they go). Look at the person first: <span class="pt">tu</span> → -s, <span class="pt">eles</span> → -ão.
      </div>`,
    words: [W2S("Vou ao cinema.", "I'm going to the cinema."), W2S("Vais à praia?", "Are you going to the beach?"), W2S("Vamos ao teatro.", "We go to the theatre."), W2S("Eles vão às compras.", "They go shopping.")],
    links: [],
    hint: "ir: vou, vais, vai, vamos, vão.",
    quiz: [
      { q: "Eu ___ ao cinema. (ir)", opts: ["vou", "vai", "vais"], why: "eu → vou." },
      { q: "Quem ___ ao ginásio?", opts: ["vai", "vão", "vou"], why: "quem → like ele: vai." },
      { q: "Nós ___ muito ao teatro.", opts: ["vamos", "vão", "vai"], why: "nós → vamos." },
      { q: "Porque é que não ___ à praia? (tu)", opts: ["vais", "vai", "vão"], why: "tu → vais." },
      { q: "O João e a Joana ___ ao Japão.", opts: ["vão", "vamos", "vai"], why: "two people = eles → vão." },
      { q: "Onde é que ela ___?", opts: ["vai", "vais", "vou"], why: "ela → vai." },
    ],
    quiz2: [
      { t: "w", q: "Não sei quando ___ a Paris. (eu, ir)", a: ["vou"], en: "I don't know when I'm going to Paris.", why: "eu → vou." },
      { t: "w", q: "Eles não ___ às compras. (ir)", a: ["vão"], en: "They don't go shopping.", why: "eles → vão." },
      { t: "w", q: "Tu ___ ao cinema hoje? (ir)", a: ["vais"], en: "Are you going to the cinema today?", why: "tu → vais." },
      { t: "w", q: "Nós ___ ao teatro. (ir)", a: ["vamos"], en: "We are going to the theatre.", why: "nós → vamos." },
      { t: "order", q: "Ordene as palavras.", a: ["Quem", "vai", "ao", "ginásio?"], why: "Quem vai ao ginásio?" },
    ]
  },
  {
    id: "ao", title: "a + o = ao: Vou à praia", sub: "Gramática C",
    gram: "p. 72 · ex. C",
    explain: `
      <p>After <b>ir</b>, the preposition <b>a</b> shows direction (to). It joins the article <b>o / a / os / as</b>:</p>
      ${list2(["a + o = <b>ao</b>: <span class=\"pt\">Vou ao cinema.</span>", "a + a = <b>à</b>: <span class=\"pt\">Vou à praia.</span>", "a + os = <b>aos</b>: <span class=\"pt\">Vou aos restaurantes.</span>", "a + as = <b>às</b>: <span class=\"pt\">Vou às compras.</span>"])}
      <p>Step 1: is the place <b>o</b> or <b>a</b>? (o cinema, a praia). Step 2: one or many? Step 3: glue <b>a</b> on.</p>
      <div class="hook"><div class="eyebrow">Trap: um / uma don't glue to a</div>
        <span class="pt">Vamos <b>a um</b> restaurante.</span> <span class="pt">O Pedro vai <b>a uma</b> discoteca.</span><br>
        Compare <b>em</b>: <span class="pt">num</span>, <span class="pt">numa</span> do glue. <b>a</b> never does.
      </div>
      <p><b>a</b> in time phrases too: <span class="pt">à noite</span> (at night), <span class="pt">às vezes</span> (sometimes).</p>
      <p><span class="pt">Vou a casa.</span> No article with casa, so just <b>a</b>.</p>`,
    words: [W2S("Vou ao ginásio.", "I go to the gym."), W2S("Vamos à praia.", "Let's go to the beach."), W2S("Vou às compras.", "I'm going shopping."), W2S("Vamos a um restaurante.", "We're going to a restaurant."), W2S("às vezes", "sometimes"), W2S("à noite", "at night")],
    links: [],
    hint: "a + o = ao, a + a = à, a + os = aos, a + as = às. a + um / uma: no change.",
    quiz: [
      { q: "Vais ___ cinema? (o cinema)", opts: ["ao", "à", "a"], why: "a + o = ao." },
      { q: "Quem vai ___ praia? (a praia)", opts: ["à", "ao", "às"], why: "a + a = à." },
      { q: "Adoro ir ___ compras. (as compras)", opts: ["às", "aos", "ao"], why: "a + as = às." },
      { q: "O Pedro vai ___ uma discoteca.", opts: ["a", "à", "numa"], why: "a doesn't glue to uma." },
      { q: "Gosto de ir ___ restaurantes italianos.", opts: ["aos", "às", "ao"], why: "os restaurantes → a + os = aos." },
      { q: "Eles vão ___ jogo do Benfica. (o jogo)", opts: ["ao", "à", "a"], why: "o jogo → ao." },
      { q: "O Marco vai ___ estrangeiro.", opts: ["ao", "à", "a"], why: "o estrangeiro → ao." },
    ],
    quiz2: [
      { t: "w", q: "Vamos ___ teatro.", a: ["ao"], en: "We're going to the theatre.", why: "o teatro → a + o = ao." },
      { t: "w", q: "O Pedro não vai ___ ginásio.", a: ["ao"], en: "Pedro isn't going to the gym.", why: "o ginásio → ao." },
      { t: "w", q: "Vou ___ praia no sábado.", a: ["à"], en: "I'm going to the beach on Saturday.", why: "a praia → a + a = à." },
      { t: "w", q: "Às vezes vamos ___ um bar.", a: ["a"], en: "Sometimes we go to a bar.", why: "a + um = a um." },
      { t: "w", q: "Vamos ao cinema ___ noite. (a + a)", a: ["à"], en: "We're going to the cinema at night.", why: "à noite." },
      { t: "order", q: "Ordene as palavras.", a: ["Vamos", "a", "um", "restaurante."], why: "a + um = a um." },
    ]
  }]
},
// ======================================================= U12
{
  id: "u12", num: "12", label: "Unidade 12 · pages 66–69", title: "Adoro café português",
  sub: "Habits, não é? / pois não?, cá and lá, at the café",
  source: "Passaporte para Português 1, Unidade 12 (pp. 66–69), Gramática p. 73, Português em Ação 3 (p. 74)",
  write: { task: "Escreva um e-mail curto a um amigo sobre os hábitos das pessoas no país onde mora. Termine com «Um abraço».", model: "Olá, Ana! Cá, em Portugal, as pessoas tomam muito café e jantam tarde. Andam pouco de bicicleta. Um abraço, Maria.", check: ["<b>cá</b> (onde estou) / <b>lá</b> (onde não estou)", "verbos -ar com eles: tomam, jantam, andam", "andar <b>de</b> + transporte"] },
  chunks: [
  {
    id: "habitos", title: "Habits: tomar, apanhar, andar de", sub: "Exercises B, D · Gramática A",
    gram: "p. 73 · ex. A",
    explain: `
      <p>New regular -ar verbs for everyday habits. Same endings as falar:</p>
      <ul>
        <li><span class="pt">tomar café</span> to have coffee · <span class="pt">tomar banho no mar</span> to swim in the sea</li>
        <li><span class="pt">apanhar sol</span> to sunbathe (literally “catch sun”)</li>
        <li><span class="pt">estacionar o carro</span> to park the car · <span class="pt">no passeio</span> on the pavement</li>
        <li><span class="pt">pagar o estacionamento</span> to pay for parking</li>
        <li><span class="pt">andar de bicicleta</span> to ride a bike</li>
      </ul>
      <div class="hook"><div class="eyebrow">Transport always takes de</div>
        <span class="pt">andar de bicicleta · ir de carro · ir de comboio · ir de autocarro</span>. No article: <span class="pt">de carro</span>, not <i>do carro</i>.
      </div>
      <p><b>tomar</b> has many uses: <span class="pt">tomar café, tomar o pequeno-almoço, tomar banho</span>. If in doubt with drinks and meals, it's tomar.</p>
      <ul>
        <li><span class="pt">Os filhos da D. Lúcia andam na escola.</span> go to school (andar here = attend)</li>
        <li><span class="pt">Eu tomo chá duas vezes por dia.</span> I have tea twice a day.</li>
      </ul>`,
    words: [W2S("tomar café", "have a coffee"), W2S("apanhar sol", "sunbathe"), W2S("estacionar o carro", "park the car"), W2S("andar de bicicleta", "ride a bike"),
      W2S("pagar", "pay"), W2S("o passeio", "pavement; walk"), W2S("o parque de estacionamento", "car park")],
    links: [],
    hint: "Regular -ar: -o, -as, -a, -amos, -am. Transport: de + no article (de carro).",
    quiz: [
      { q: "O Miguel ___ o carro na rua. (estacionar)", opts: ["estaciona", "estaciono", "estacionam"], why: "ele → -a." },
      { q: "Eu ___ chá duas vezes por dia. (tomar)", opts: ["tomo", "toma", "tomas"], why: "eu → -o." },
      { q: "Não ___ o estacionamento? (tu / pagar)", opts: ["pagas", "paga", "pago"], why: "tu → -as." },
      { q: "to sunbathe:", opts: ["apanhar sol", "tomar sol", "andar sol"], why: "apanhar sol." },
      { q: "Ando ___ bicicleta.", opts: ["de", "na", "em"], why: "Transport → de." },
      { q: "A Ana ___ banho no mar. (tomar)", opts: ["toma", "tomo", "tomam"], why: "ela → toma." },
    ],
    quiz2: [
      { t: "w", q: "Eles ___ café na rua. (tomar)", a: ["tomam"], en: "They have coffee on the street.", why: "eles → -am." },
      { t: "w", q: "Os portugueses andam pouco ___ bicicleta.", a: ["de"], en: "Portuguese people don't cycle much.", why: "andar de + transporte." },
      { t: "w", q: "Nós ___ o estacionamento. (pagar)", a: ["pagamos"], en: "We pay for the parking.", why: "nós → -amos." },
      { t: "w", q: "Gosto de ___ sol na praia.", a: ["apanhar"], en: "I like sunbathing on the beach.", why: "apanhar sol." },
      { q: "Vou ___ carro.", opts: ["de", "do", "a"], why: "Transporte: de, sem artigo." },
    ]
  },
  {
    id: "confirma", title: "Tag questions: não é? pois não?", sub: "Gramática B",
    gram: "p. 73 · ex. B",
    explain: `
      <p>To check something you think is true, add a short question at the end, like English “isn't it?”.</p>
      <p><b>Step 1.</b> Is the sentence positive or negative?</p>
      <ul>
        <li><b>Positive</b> → <b>não</b> + the same verb: <span class="pt">Ela é médica, <b>não é</b>?</span> <span class="pt">Falas russo, <b>não falas</b>?</span> <span class="pt">Eles têm uma casa em Sintra, <b>não têm</b>?</span></li>
        <li><b>Negative</b> → always <b>pois não?</b> <span class="pt">Não vais ao cinema, <b>pois não</b>?</span> <span class="pt">Ela não é rica, <b>pois não</b>?</span></li>
      </ul>
      <p><b>Step 2.</b> Copy the verb exactly as it is: <span class="pt">Vocês vão ao cinema, não <b>vão</b>?</span></p>
      <div class="hook"><div class="eyebrow">Like English</div>
        You're tired, <i>aren't you</i>? → <span class="pt">Estás cansado, não estás?</span> Portuguese just repeats the verb with não. For negatives, one fixed tag: pois não?
      </div>`,
    words: [W2S("Ela é médica, não é?", "She's a doctor, isn't she?"), W2S("Falas russo, não falas?", "You speak Russian, don't you?"), W2S("Não vais, pois não?", "You aren't going, are you?")],
    links: [],
    hint: "Positive sentence → não + same verb. Negative sentence → pois não?",
    quiz: [
      { q: "Trabalhas muito, ___?", opts: ["não trabalhas", "pois não", "não trabalha"], why: "Positive → não + same verb." },
      { q: "Não gostas do teu trabalho, ___?", opts: ["pois não", "não gostas", "não é"], why: "Negative → pois não." },
      { q: "Estás no Algarve, ___?", opts: ["não estás", "não és", "pois não"], why: "Same verb: estás." },
      { q: "Este não é o teu pai, ___?", opts: ["pois não", "não é", "não está"], why: "Negative → pois não." },
      { q: "Vocês vão ao cinema, ___?", opts: ["não vão", "não vamos", "pois não"], why: "Copy the verb: vão." },
      { q: "Usa óculos, ___?", opts: ["não usa", "não usas", "pois não"], why: "Positive → não usa." },
    ],
    quiz2: [
      { t: "w", q: "Falas russo, não ___?", a: ["falas"], en: "You speak Russian, don't you?", why: "O mesmo verbo: falas." },
      { t: "w", q: "Ele não mora em Lisboa, ___ não?", a: ["pois"], en: "He doesn't live in Lisbon, does he?", why: "Frase negativa → pois não?" },
      { t: "w", q: "Isto não é teu, ___?", a: ["pois não"], en: "This isn't yours, is it?", why: "Frase negativa → pois não?" },
      { t: "w", q: "Vocês estão cansados, não ___?", a: ["estão"], en: "You're tired, aren't you?", why: "O mesmo verbo: estão." },
      { t: "w", q: "Eles têm uma casa em Sintra, não ___?", a: ["têm"], en: "They have a house in Sintra, don't they?", why: "eles → têm (com acento)." },
    ]
  },
  {
    id: "ca", title: "cá and lá, aqui, aí, ali", sub: "Gramática C",
    gram: "p. 73 · ex. C",
    explain: `
      <p>You know <span class="pt">aqui</span> (here, near me), <span class="pt">aí</span> (there, near you), <span class="pt">ali</span> (over there). They point at an exact spot.</p>
      <p><b>cá</b> and <b>lá</b> are about a whole area: a country, a city.</p>
      <ul>
        <li><b>cá</b> = where I am now (here, in this country): <span class="pt">Cá, no meu país, as pessoas são muito simpáticas.</span></li>
        <li><b>lá</b> = where I'm not (there, in that country): <span class="pt">O Andreas, agora, está lá na Alemanha.</span></li>
      </ul>
      <div class="hook"><div class="eyebrow">Spot vs area</div>
        <span class="pt">O teu telemóvel está <b>aqui</b> no meu quarto.</span> an exact spot<br>
        <span class="pt">Sou alemão, mas agora estou <b>cá</b> em Portugal.</span> the whole country
      </div>
      <p><span class="pt">O Serhiy está cá em Lisboa agora? — Não, está lá na Ucrânia.</span></p>`,
    words: [W2S("cá em Portugal", "here in Portugal"), W2S("lá na Alemanha", "there in Germany"), W2S("O que é isso aí?", "What's that (near you)?"), W2S("Está ali na rua.", "It's over there in the street.")],
    links: [],
    hint: "aqui / aí / ali = an exact spot. cá = this country / city (I'm here). lá = that country / city (I'm not there).",
    quiz: [
      { q: "O que é isso ___? (near you)", opts: ["aí", "aqui", "lá"], why: "isso + near you → aí." },
      { q: "Sou alemão, mas agora estou ___ em Portugal.", opts: ["cá", "lá", "ali"], why: "I'm in this country now → cá." },
      { q: "Gosto de estar ___ em Lisboa. (I'm in Lisbon)", opts: ["cá", "lá", "aí"], why: "Where I am → cá." },
      { q: "Aquele carro ___ é o novo BMW. (over there)", opts: ["ali", "aqui", "cá"], why: "aquele → ali." },
      { q: "Não, está ___ na Ucrânia. (I'm not there)", opts: ["lá", "cá", "aqui"], why: "A country where I'm not → lá." },
      { q: "Como se diz isto ___ em português?", opts: ["aqui", "lá", "ali"], why: "isto → aqui." },
    ],
    quiz2: [
      { t: "w", q: "Moro em Portugal. ___ as pessoas tomam muito café. (no país onde estou)", a: ["Cá", "Aqui"], en: "Here people drink a lot of coffee.", why: "O país onde estou → cá." },
      { t: "w", q: "O meu irmão vive no Brasil. ___ está calor.", a: ["Lá"], en: "It's hot there.", why: "Um país onde não estou → lá." },
      { t: "w", q: "O teu livro está ___ na minha mesa. (perto de mim)", a: ["aqui"], en: "Your book is here on my desk.", why: "Um sítio perto de mim → aqui." },
      { q: "O que é isso ___? (perto de ti)", opts: ["aí", "aqui", "lá"], why: "isso → aí." },
    ]
  },
  {
    id: "cafe", title: "Português em ação 3: Num café", sub: "p. 74 · ordering at a pastelaria",
    gram: "",
    explain: `
      <p><b>o café</b> = coffee AND the place. A typical Portuguese café is a <b>pastelaria</b>.</p>
      <ul>
        <li><span class="pt">uma bica</span> an espresso (Lisbon) · <span class="pt">uma bica cheia</span> a slightly longer one</li>
        <li><span class="pt">uma meia de leite</span> coffee with milk in a cup (in a café; <i>café com leite</i> is fine at home)</li>
        <li><span class="pt">um pastel de nata</span> custard tart · <span class="pt">um croissant simples</span> plain · <span class="pt">uma tosta mista</span> ham and cheese toastie</li>
        <li><span class="pt">uma água natural / fresca</span> room temperature / cold · <span class="pt">com gelo</span> with ice</li>
      </ul>
      <p>The dialogue:</p>
      <ul>
        <li>Staff: <span class="pt">Diga, faz favor.</span> What can I get you? · <span class="pt">E mais?</span> Anything else? (= Mais alguma coisa?)</li>
        <li>You: <span class="pt">É para levar.</span> To take away. · <span class="pt">É para comer aqui.</span> To eat here.</li>
        <li><span class="pt">A conta é junta ou separada?</span> One bill or separate? · <span class="pt">Quanto é?</span> How much is it?</li>
        <li><span class="pt">Só tenho uma nota de 20.</span> I only have a 20 note. — <span class="pt">Não faz mal.</span> No problem. · <span class="pt">o troco</span> change</li>
      </ul>`,
    words: [W2S("Diga, faz favor.", "What can I get you?"), W2S("uma bica", "an espresso"), W2S("uma meia de leite", "a white coffee"), W2S("É para levar.", "It's to take away."),
      W2S("Quanto é?", "How much is it?"), W2S("Não faz mal.", "No problem."), W2S("o troco", "change (money)")],
    links: [],
    hint: "bica = espresso, meia de leite = white coffee, para levar = take away, troco = change, conta junta / separada.",
    quiz: [
      { q: "The waiter says “E mais?” He means…", opts: ["Anything else?", "More coffee?", "And you?"], why: "Short for Mais alguma coisa?" },
      { q: "You want it to take away:", opts: ["É para levar.", "É para comer aqui.", "É separada."], why: "levar = take." },
      { q: "A white coffee in Portugal:", opts: ["uma meia de leite", "uma bica", "uma água natural"], why: "café com leite is Brazilian." },
      { q: "Cold water:", opts: ["uma água fresca", "uma água natural", "uma água com leite"], why: "natural = room temperature." },
      { q: "“Só tenho uma nota de 20.” — “___”", opts: ["Não faz mal.", "Quanto é?", "Diga, faz favor."], why: "No problem." },
      { q: "“A conta é junta ou separada?” asks…", opts: ["one bill or separate bills", "cash or card", "here or to take away"], why: "junta = together." },
    ],
    quiz2: [
      { t: "w", q: "Uma bica ___, faz favor.", a: ["cheia"], en: "A long espresso, please.", why: "uma bica cheia." },
      { t: "w", q: "Um pastel de ___, faz favor.", a: ["nata"], en: "A custard tart, please.", why: "pastel de nata." },
      { t: "w", q: "Uma tosta ___, faz favor. (fiambre e queijo)", a: ["mista"], en: "A ham and cheese toastie, please.", why: "tosta mista." },
      { t: "w", q: "— São três euros e quinze cêntimos. — Só tenho uma nota de 20. — Aqui está o seu ___.", a: ["troco"], en: "Here's your change.", why: "o troco." },
      { t: "w", q: "___ é? — São dois euros.", a: ["Quanto"], en: "How much is it?", why: "Quanto é?" },
    ]
  }]
},
// ======================================================= U13
{
  id: "u13", num: "13", label: "Unidade 13 · pages 76–79", title: "Faço anos a 10 de dezembro",
  sub: "Time, the hour, dates, birthdays, fazer",
  source: "Passaporte para Português 1, Unidade 13 (pp. 76–79), Gramática p. 92",
  write: { task: "Quando é que faz anos? E duas pessoas da sua família? Escreva 3 frases com datas.", model: "Faço anos a 12 de março. A minha mãe faz anos a 5 de julho. O meu irmão faz anos em dezembro.", check: ["<b>faço</b> (eu) / <b>faz</b> (ele, ela)", "<b>a</b> 12 de março ou <b>no dia</b> 12 de março", "<b>em</b> + mês: em dezembro"] },
  chunks: [
  {
    id: "tempo", title: "How long? Quanto tempo dura?", sub: "Exercises A–C",
    gram: "",
    explain: `
      <p>Units of time, from short to long:</p>
      <p><span class="pt">um segundo · um minuto · um quarto de hora (15 min) · meia hora · uma hora · um dia · uma semana · um mês · um ano · um século</span></p>
      <ul>
        <li><span class="pt">Um minuto são 60 segundos.</span> <span class="pt">Uma semana são 7 dias.</span> Note <b>são</b>: the number after it is plural.</li>
        <li>Plural of <span class="pt">mês</span> is <span class="pt">meses</span> (the accent goes).</li>
      </ul>
      <p><b>durar</b> = to last. Regular -ar: <span class="pt">Quanto tempo dura um jogo de futebol? — Dura uma hora e meia.</span></p>
      <div class="hook"><div class="eyebrow">meia hora vs uma hora e meia</div>
        <span class="pt">meia hora</span> = 30 minutes. <span class="pt">uma hora e meia</span> = 90 minutes. <b>meia</b> agrees with <b>hora</b> (feminine).
      </div>`,
    words: [W2S("um segundo", "a second"), W2S("um quarto de hora", "a quarter of an hour"), W2S("meia hora", "half an hour"), W2S("um mês / dois meses", "a month / two months"),
      W2S("um século", "a century"), W2S("Quanto tempo dura o filme?", "How long is the film?"), W2S("Dura duas horas.", "It lasts two hours.")],
    links: [],
    hint: "segundo < minuto < quarto de hora < meia hora < hora < dia < semana < mês < ano < século. durar = to last.",
    quiz: [
      { q: "Um século são 100…", opts: ["anos", "meses", "dias"], why: "século = 100 years." },
      { q: "Um quarto de hora são…", opts: ["15 minutos", "45 minutos", "4 minutos"], why: "quarto = a quarter." },
      { q: "Uma semana são 7…", opts: ["dias", "semanas", "horas"], why: "7 dias." },
      { q: "Which is longer?", opts: ["uma hora e meia", "meia hora", "um quarto de hora"], why: "90 minutes." },
      { q: "Quanto tempo ___ o filme? (durar)", opts: ["dura", "duras", "duram"], why: "o filme → ele → dura." },
      { q: "Plural of mês:", opts: ["meses", "mêses", "mês"], why: "The accent goes: meses." },
    ],
    quiz2: [
      { t: "w", q: "Um dia são 24 ___.", a: ["horas"], en: "A day is 24 hours.", why: "hora → horas." },
      { t: "w", q: "Meia hora são 30 ___.", a: ["minutos"], en: "Half an hour is 30 minutes.", why: "minuto → minutos." },
      { t: "w", q: "Um ano são doze ___.", a: ["meses"], en: "A year is twelve months.", why: "mês → meses (sem acento)." },
      { t: "w", q: "Quanto tempo ___ um jogo de futebol? (durar)", a: ["dura"], en: "How long does a football match last?", why: "um jogo → dura." },
    ]
  },
  {
    id: "horas", title: "What time is it? Que horas são?", sub: "Exercises D, E · Gramática A, B",
    gram: "p. 92 · ex. A, B",
    explain: `
      <p><b>Que horas são?</b> What time is it?</p>
      <ul>
        <li>14h00 <span class="pt">São duas horas.</span> · 14h05 <span class="pt">São duas e cinco.</span></li>
        <li>14h15 <span class="pt">São duas e um quarto.</span> · 14h30 <span class="pt">São duas e meia.</span></li>
        <li>14h40 <span class="pt">São vinte para as três.</span> · 14h45 <span class="pt">É um quarto para as três.</span></li>
        <li>13h00 <span class="pt">É uma hora.</span> · 12h00 <span class="pt">É meio-dia.</span> · 24h00 <span class="pt">É meia-noite.</span></li>
      </ul>
      <div class="hook ru-only"><div class="eyebrow">Like Russian</div>
        <span class="pt">vinte para as três</span> = “twenty to three”, the same idea as Russian: count down to the next hour.
      </div>
      <p><b>Step 1.</b> One o'clock, noon, midnight and <b>um quarto para…</b> (a quarter is one) → <b>É</b>. Everything else → <b>São</b>.<br>
      <b>Step 2.</b> After half past, count what's missing to the next hour: <span class="pt">vinte <b>para as</b> três</span> = 20 to 3.</p>
      <p><b>A que horas…?</b> At what time? The answer starts with a + the: <span class="pt">À uma. Às duas. Ao meio-dia. À meia-noite.</span></p>
      <div class="hook"><div class="eyebrow">Written 24 h, spoken 12 h</div>
        You see <b>20h00</b>, you say <span class="pt">oito horas</span> (not “vinte horas”). Add <span class="pt">da manhã / da tarde / da noite</span> to be exact: <span class="pt">às oito da noite</span>.
      </div>
      <ul>
        <li><b>daqui a</b> = in (time from now): <span class="pt">A aula começa daqui a duas horas.</span> <span class="pt">Faço anos daqui a dois dias.</span></li>
        <li><b>faltar</b> = to be left: <span class="pt">Faltam vinte minutos para o fim do filme.</span> <span class="pt">Falta uma hora.</span> faltam (plural) / falta (one).</li>
      </ul>`,
    words: [W2S("Que horas são?", "What time is it?"), W2S("São duas e meia.", "It's half past two."), W2S("É um quarto para as três.", "It's a quarter to three."),
      W2S("A que horas começa?", "What time does it start?"), W2S("Às oito da noite.", "At eight in the evening."), W2S("daqui a dois dias", "in two days"), W2S("Faltam dez minutos.", "Ten minutes to go.")],
    links: [],
    hint: "É uma / meio-dia / meia-noite / um quarto para…, all the rest São. A que horas? → À uma, Às duas, Ao meio-dia. daqui a = in (from now).",
    quiz: [
      { q: "22h15:", opts: ["São dez e um quarto.", "É dez e um quarto.", "São vinte e duas e um quarto."], why: "Spoken 12 h, São." },
      { q: "05h30:", opts: ["São cinco e meia.", "São cinco e meio.", "É cinco e meia."], why: "meia (hora)." },
      { q: "16h45:", opts: ["É um quarto para as cinco.", "São um quarto para as quatro.", "São quatro e três quartos."], why: "15 min to 5." },
      { q: "24h00:", opts: ["É meia-noite.", "São meia-noite.", "É meio-dia."], why: "É meia-noite." },
      { q: "Vamos ao cinema ___ três.", opts: ["às", "as", "à"], why: "a + as (horas) = às." },
      { q: "A aula começa ___ meio-dia.", opts: ["ao", "à", "às"], why: "o meio-dia → ao." },
      { q: "A aula acaba daqui ___ 20 minutos.", opts: ["a", "à", "em"], why: "daqui a." },
    ],
    quiz2: [
      { t: "w", q: "17h10 → São cinco e ___.", a: ["dez"], en: "It's ten past five.", why: "17h = cinco da tarde." },
      { t: "w", q: "O filme começa ___ uma e meia.", a: ["à"], en: "The film starts at half past one.", why: "a + a (uma) = à." },
      { t: "w", q: "O filme acaba ___ onze horas.", a: ["às"], en: "The film ends at eleven.", why: "a + as = às." },
      { t: "w", q: "___ 20 minutos para o fim do filme. (faltar)", a: ["Faltam"], en: "There are 20 minutes left until the end of the film.", why: "20 minutos (plural) → faltam." },
      { t: "w", q: "O fim de semana é ___ a dois dias.", a: ["daqui"], en: "The weekend is in two days.", why: "daqui a." },
      { t: "order", q: "Ordene as palavras.", a: ["A", "que", "horas", "começa", "a", "aula", "de", "português?"], why: "A que horas + verbo + sujeito." },
    ]
  },
  {
    id: "datas", title: "Months and dates", sub: "Exercises F–J, M · Gramática D",
    gram: "p. 92 · ex. D",
    explain: `
      <p>The months (no capital letter): <span class="pt">janeiro, fevereiro, março, abril, maio, junho, julho, agosto, setembro, outubro, novembro, dezembro</span>.</p>
      <ul>
        <li><span class="pt">Em que mês estamos? — Estamos em novembro.</span></li>
        <li><span class="pt">Quantos são hoje? — São 17.</span> = the date. <span class="pt">Que dia é hoje? — É segunda-feira.</span> = usually the weekday.</li>
        <li>A date: <span class="pt">17 de dezembro de 2026</span> (day <b>de</b> month <b>de</b> year).</li>
      </ul>
      <p><b>Which preposition?</b></p>
      <ul>
        <li>month, year → <b>em</b>: <span class="pt">em julho, em 1990</span></li>
        <li>holidays → <b>em</b> + the: <span class="pt">no Natal, na Páscoa</span></li>
        <li>a date → <b>a</b> or <b>no dia</b>: <span class="pt">a 10 de março = no dia 10 de março</span></li>
      </ul>
      <p>Years are read like big numbers, with <b>e</b> before the tens and the units: 1983 = <span class="pt">mil novecentos e oitenta e três</span>.</p>
      <p><span class="pt">O Dia de Natal é a 25 de dezembro. O Dia do Trabalhador é a 1 de maio.</span></p>`,
    words: [W2S("Em que mês estamos?", "What month is it?"), W2S("Quantos são hoje?", "What's the date today?"), W2S("em julho", "in July"), W2S("no Natal", "at Christmas"),
      W2S("a 10 de março", "on the 10th of March"), W2S("a data de nascimento", "date of birth")],
    links: [],
    hint: "em + month / year (em maio, em 1990). no Natal, na Páscoa. Date: a 10 de março / no dia 10 de março.",
    quiz: [
      { q: "As férias começam ___ julho.", opts: ["em", "a", "no"], why: "Month → em." },
      { q: "Ela faz anos ___ dia 8 de maio.", opts: ["no", "de", "ao"], why: "no dia + date." },
      { q: "___ que mês estamos?", opts: ["Em", "No", "A"], why: "Em que mês…?" },
      { q: "Vou a Paris ___ 10 de março.", opts: ["a", "de", "ao"], why: "Date without dia → a." },
      { q: "___ Natal vamos a Espanha.", opts: ["No", "Em", "Ao"], why: "o Natal → em + o = no." },
      { q: "“Quantos são hoje?” asks for…", opts: ["the date", "the weekday", "the time"], why: "Quantos (dias) são hoje? = the date." },
      { q: "1983:", opts: ["mil novecentos e oitenta e três", "mil e novecentos oitenta e três", "um mil novecentos oitenta e três"], why: "e before tens and units, not after mil here." },
    ],
    quiz2: [
      { t: "w", q: "Estamos ___ 4 de novembro.", a: ["a"], en: "It's the 4th of November.", why: "Data → a." },
      { t: "w", q: "O Dia de Natal é a 25 de ___. (mês 12)", a: ["dezembro"], en: "Christmas Day is on 25 December.", why: "dezembro, com letra pequena." },
      { t: "w", q: "O Dia do Trabalhador é a 1 de ___. (mês 5)", a: ["maio"], en: "Labour Day is on 1 May.", why: "maio." },
      { t: "w", q: "Vamos ao Brasil ___ Páscoa.", a: ["na"], en: "We're going to Brazil at Easter.", why: "a Páscoa → em + a = na." },
      { t: "w", q: "O exame é ___ 2027.", a: ["em"], en: "The exam is in 2027.", why: "Ano → em." },
    ]
  },
  {
    id: "anos", title: "Birthdays: fazer anos, Parabéns!", sub: "Exercises K, L · Gramática C",
    gram: "p. 92 · ex. C",
    explain: `
      <p><b>fazer anos</b> = to have a birthday (not “to throw a party”). <b>fazer</b> is irregular:</p>
      ${cj2(["faço", "fazes", "faz", "fazemos", "fazem"], ["do / make", "do / make", "does / makes", "do / make", "do / make"])}
      <ul>
        <li><span class="pt">Quando é que fazes anos? — Faço anos a 10 de dezembro.</span></li>
        <li><span class="pt">Qual é a tua data de nascimento? — É 14 de setembro de 1983.</span></li>
        <li><span class="pt">A minha mãe faz anos hoje. — Parabéns!</span></li>
      </ul>
      <p>Short reactions from the unit:</p>
      <ul>
        <li><span class="pt">Parabéns!</span> Happy birthday! / Congratulations!</li>
        <li><span class="pt">Que pena!</span> What a pity! · <span class="pt">Ainda bem.</span> Good, I'm glad. · <span class="pt">Pois é.</span> Exactly. / That's right.</li>
      </ul>
      <div class="hook"><div class="eyebrow">quando vs quanto</div>
        <span class="pt">quando</span> = when. <span class="pt">quanto</span> = how much. One letter apart, easy to mix up.
      </div>`,
    words: [W2S("Quando é que fazes anos?", "When is your birthday?"), W2S("Faço anos a 10 de dezembro.", "My birthday is on 10 December."), W2S("Parabéns!", "Happy birthday!"),
      W2S("Que pena!", "What a pity!"), W2S("Ainda bem.", "Good. / I'm glad."), W2S("Pois é.", "That's right.")],
    links: [],
    hint: "fazer: faço, fazes, faz, fazemos, fazem. fazer anos = to have a birthday. Quando = when.",
    quiz: [
      { q: "A Sara e o Rui ___ anos em maio.", opts: ["fazem", "fazemos", "faz"], why: "two people → fazem." },
      { q: "Eu ___ anos amanhã.", opts: ["faço", "fazo", "faz"], why: "eu → faço (ç!)." },
      { q: "O que é que ___ amanhã? (tu)", opts: ["fazes", "faz", "fazem"], why: "tu → fazes." },
      { q: "A minha mãe faz anos hoje. — ___", opts: ["Parabéns!", "Que pena!", "Ainda bem."], why: "Birthday → Parabéns!" },
      { q: "Este filme é muito mau. — ___", opts: ["Pois é.", "Parabéns!", "Ainda bem."], why: "Agreeing → Pois é." },
      { q: "Não vamos ao Algarve. Estamos sem dinheiro. — ___", opts: ["Que pena!", "Parabéns!", "Ainda bem."], why: "Bad news → Que pena!" },
      { q: "___ é que fazes anos? — A 6 de fevereiro.", opts: ["Quando", "Quanto", "Qual"], why: "when → quando." },
    ],
    quiz2: [
      { t: "w", q: "Nós ___ anos em outubro. (fazer)", a: ["fazemos"], en: "Our birthdays are in October.", why: "nós → fazemos." },
      { t: "w", q: "O Hugo ___ uma festa amanhã. (fazer)", a: ["faz"], en: "Hugo is having a party tomorrow.", why: "ele → faz." },
      { t: "w", q: "— Temos muita comida em casa. — ___ bem. Estou com fome.", a: ["Ainda"], en: "Good, I'm hungry.", why: "Ainda bem." },
      { t: "w", q: "Ele faz anos ___ 8 de maio.", a: ["a"], en: "His birthday is on 8 May.", why: "Data → a." },
      { t: "order", q: "Ordene as palavras.", a: ["Quando", "é", "que", "fazes", "anos?"], why: "Quando é que + verbo." },
    ]
  }]
},
// ======================================================= U14
{
  id: "u14", num: "14", label: "Unidade 14 · pages 80–83", title: "Levanto-me às 8 horas",
  sub: "Daily routine, reflexive verbs, a / para, time words",
  source: "Passaporte para Português 1, Unidade 14 (pp. 80–83), Gramática p. 93",
  write: { task: "Descreva o seu dia normal em 4–5 frases, com as horas.", model: "Acordo às sete e levanto-me às sete e meia. Tomo o pequeno-almoço às oito. Vou para o escritório às nove. À noite janto às oito e deito-me às onze.", check: ["<b>acordo</b> (sem me), mas <b>levanto-me</b>, <b>deito-me</b>", "<b>não me</b> levanto: me antes do verbo depois de não", "<b>às</b> + hora; de manhã, à tarde, à noite", "vou <b>para</b> o escritório (o dia todo)"] },
  chunks: [
  {
    id: "rotina", title: "My day: acordo, levanto-me, deito-me", sub: "Exercises A–E",
    gram: "",
    explain: `
      <p>A day in order:</p>
      <ul>
        <li><span class="pt">acordar</span> wake up → <span class="pt">levantar-se</span> get up → <span class="pt">tomar duche</span> shower</li>
        <li><span class="pt">tomar o pequeno-almoço</span> have breakfast → <span class="pt">ir para o escritório</span> go to the office → <span class="pt">chegar ao escritório</span> arrive</li>
        <li><span class="pt">almoçar</span> have lunch → <span class="pt">voltar para casa</span> go back home → <span class="pt">jantar</span> have dinner → <span class="pt">deitar-se / ir para a cama</span> go to bed</li>
      </ul>
      <div class="hook ru-only"><div class="eyebrow">Trap for Russian speakers</div>
        In Russian, “to wake up” has the reflexive ending and “to get up” doesn't. Portuguese is the other way round: <span class="pt">acordo</span> (no me!), but <span class="pt">levanto-me</span>, <span class="pt">deito-me</span>. So <i>acordo-me</i> is wrong.
      </div>
      <div class="hook"><div class="eyebrow">acordar ≠ levantar-se</div>
        <span class="pt">A Ana acorda às 7, mas levanta-se às 7 e meia.</span> She wakes up at 7 but gets up at 7.30.
      </div>
      <ul>
        <li><span class="pt">levar os filhos à escola</span> take the kids to school ≠ <span class="pt">ir buscar os filhos</span> pick them up</li>
        <li><b>fazer</b>: <span class="pt">fazer compras, fazer tarefas domésticas, fazer o jantar</span></li>
        <li>Opposites: <span class="pt">perto ≠ longe, cedo ≠ tarde, ir ≠ voltar, antes ≠ depois, começar ≠ acabar, levantar-se ≠ deitar-se</span></li>
      </ul>`,
    words: [W2S("acordar", "wake up"), W2S("levantar-se", "get up"), W2S("tomar duche", "have a shower"), W2S("voltar para casa", "go back home"), W2S("deitar-se", "go to bed"),
      W2S("ir buscar os filhos", "pick up the kids"), W2S("as tarefas domésticas", "housework")],
    links: [],
    hint: "Opposites: cedo ≠ tarde, perto ≠ longe, antes ≠ depois, começar ≠ acabar, ir ≠ voltar, levantar-se ≠ deitar-se.",
    quiz: [
      { q: "What comes first?", opts: ["acordar", "levantar-se", "tomar duche"], why: "You wake up before you get up." },
      { q: "Opposite of cedo:", opts: ["tarde", "longe", "depois"], why: "cedo ≠ tarde." },
      { q: "Opposite of começar:", opts: ["acabar", "voltar", "deitar-se"], why: "começar ≠ acabar." },
      { q: "Opposite of perto:", opts: ["longe", "tarde", "antes"], why: "perto ≠ longe." },
      { q: "Opposite of levar os filhos à escola:", opts: ["ir buscar os filhos", "levantar os filhos", "voltar os filhos"], why: "levar ≠ ir buscar." },
      { q: "___ compras ao sábado. (I do the shopping)", opts: ["Faço", "Tomo", "Vou"], why: "fazer compras." },
    ],
    quiz2: [
      { t: "w", q: "O contrário de antes: ___", a: ["depois"], why: "antes ≠ depois." },
      { t: "w", q: "O contrário de ir: ___", a: ["voltar", "vir"], why: "ir ≠ voltar." },
      { t: "w", q: "Normalmente ___ o pequeno-almoço às oito. (eu, tomar)", a: ["tomo"], en: "I usually have breakfast at eight.", why: "tomar o pequeno-almoço." },
      { t: "w", q: "Faço tarefas ___ ao domingo. (em casa)", a: ["domésticas"], en: "I do housework on Sundays.", why: "tarefas domésticas." },
      { t: "w", q: "O contrário de cedo: ___", a: ["tarde"], why: "cedo ≠ tarde." },
    ]
  },
  {
    id: "reflexos", title: "Reflexive verbs: levanto-me / não me levanto", sub: "Exercises I, J · Gramática A",
    gram: "p. 93 · ex. A",
    explain: `
      <p>You know <span class="pt">chamar-se</span>. Many routine verbs work the same: <span class="pt">levantar-se, deitar-se, encontrar-se (com)</span>.</p>
      ${cj2(["levanto-me", "levantas-te", "levanta-se", "levantamo-nos", "levantam-se"], ["get up", "get up", "gets up", "get up", "get up"])}
      <p><b>nós:</b> the -s of the verb drops: <span class="pt">levantamo<b>s</b> + nos → levantamo-nos</span>.</p>
      <p><b>Where does me / te / se go?</b></p>
      <ul>
        <li>Normally <b>after</b> the verb, with a hyphen: <span class="pt">Levanto-me às 7.</span></li>
        <li><b>Before</b> the verb after:
          <ul>
            <li>question words: <span class="pt">A que horas <b>te</b> levantas? Onde <b>te</b> encontras com a Ana?</span></li>
            <li><b>não</b>: <span class="pt">Não <b>me</b> levanto às 7.</span> (also <span class="pt">não nos levantamos</span>, the -s stays)</li>
            <li><span class="pt">nunca, raramente, já, ainda, só, também, que, porque, todos</span>: <span class="pt">Nunca me deito tarde.</span></li>
          </ul></li>
        <li>A yes/no question has no question word, so after: <span class="pt">Deitas-te tarde? Você chama-se Tomás?</span></li>
      </ul>
      <div class="hook"><div class="eyebrow">Quick test</div>
        Is there a question word, não, nunca, também…  before the verb? Yes → pronoun before. No → pronoun after with “-”.
      </div>`,
    words: [W2S("Levanto-me às sete.", "I get up at seven."), W2S("Não me levanto cedo.", "I don't get up early."), W2S("A que horas te deitas?", "What time do you go to bed?"),
      W2S("Levantamo-nos tarde.", "We get up late."), W2S("Encontro-me com amigos.", "I meet friends.")],
    links: [],
    hint: "Pronoun AFTER the verb (Levanto-me), but BEFORE after question words, não, nunca, já, ainda, só, também, que, porque, todos. nós: levantamo-nos.",
    quiz: [
      { q: "A que horas ___?", opts: ["te deitas", "deitas-te", "se deitas"], why: "Question word (a que horas) → pronoun before." },
      { q: "Ela não ___ Glória.", opts: ["se chama", "chama-se", "te chama"], why: "não → pronoun before." },
      { q: "Nós ___ tarde.", opts: ["levantamo-nos", "levantamos-nos", "nos levantamos-nos"], why: "levantamos + nos → levantamo-nos." },
      { q: "Porque é que vocês não ___?", opts: ["se deitam", "deitam-se", "vos deitam"], why: "não → before. vocês → se." },
      { q: "Tu ___ Rafael?", opts: ["chamas-te", "te chamas", "chama-se"], why: "Yes/no question, no question word → after." },
      { q: "Ele não ___ com a mãe.", opts: ["se encontra", "encontra-se", "se encontram"], why: "não → before." },
      { q: "Nunca ___ muito tarde.", opts: ["me deito", "deito-me", "deito me"], why: "nunca → pronoun before (Revisão A, 10)." },
    ],
    quiz2: [
      { t: "w", q: "A que horas ___ encontras com o João?", a: ["te"], en: "What time are you meeting João?", why: "Palavra interrogativa → te antes do verbo." },
      { t: "w", q: "O Pedro ___ às 7h30. (levantar-se)", a: ["levanta-se"], en: "Pedro gets up at 7.30.", why: "Nada antes → depois do verbo: levanta-se." },
      { t: "w", q: "Eu não ___ cedo. (levantar-se)", a: ["me levanto"], en: "I don't get up early.", why: "não → me antes do verbo." },
      { t: "w", q: "Nós ___ às onze. (deitar-se)", a: ["deitamo-nos"], en: "We go to bed at eleven.", why: "deitamos + nos → deitamo-nos." },
      { t: "w", q: "Corrija: «Acordo-me sempre muito cedo.» →", a: ["Acordo sempre muito cedo."], en: "I always wake up very early.", why: "acordar não é reflexo." },
      { t: "order", q: "Ordene as palavras.", a: ["A", "que", "horas", "te", "levantas?"], why: "Palavra interrogativa → te antes do verbo." },
    ]
  },
  {
    id: "apara", title: "Vou a casa or vou para casa?", sub: "Gramática B",
    gram: "p. 93 · ex. B",
    explain: `
      <p>After <b>ir</b> and <b>voltar</b>:</p>
      <ul>
        <li><b>a</b> = short stay: <span class="pt">Vou a casa. Volto já.</span> I'm popping home, back soon.</li>
        <li><b>para</b> = long stay: <span class="pt">Vou para casa. Até amanhã.</span> I'm going home for the day.</li>
      </ul>
      <p>So: <span class="pt">Vou <b>à</b> casa de banho / <b>ao</b> cinema / <b>ao</b> ginásio</span> (short). <span class="pt">Vou <b>para a</b> cama</span> (all night). <span class="pt">Vou <b>para o</b> escritório</span> (all day).</p>
      <div class="hook"><div class="eyebrow">chegar: always a</div>
        <span class="pt">Chego <b>a</b> casa muito tarde. O Jorge chega <b>ao</b> escritório às 9h. A que horas chegas <b>a</b> Lisboa?</span> Never <i>chegar para</i>.
      </div>
      <p><b>começar a</b> + verb: <span class="pt">Começo a trabalhar às 8.</span></p>`,
    words: [W2S("Vou a casa. Volto já.", "I'm popping home. Back soon."), W2S("Vou para casa.", "I'm going home (for the day)."), W2S("Vou para a cama.", "I'm going to bed."),
      W2S("Chego a casa tarde.", "I get home late."), W2S("Começo a trabalhar às 8.", "I start work at 8.")],
    links: [],
    hint: "ir / voltar + a = short stay, + para = long stay. chegar + a always. começar a + verb.",
    quiz: [
      { q: "Ele vai ___ casa às 19h00. (for the night)", opts: ["para", "a", "à"], why: "Long stay → para. casa has no article." },
      { q: "Vou ___ casa de banho.", opts: ["à", "para a", "a"], why: "Short stay, a casa de banho → à." },
      { q: "Gosto de ir ___ cinema.", opts: ["ao", "para o", "a"], why: "A film = short stay → ao." },
      { q: "Volto sempre ___ casa muito tarde. (for the night)", opts: ["para", "à", "ao"], why: "Back home for the night → para." },
      { q: "A que horas vais ___ cama?", opts: ["para a", "à", "a"], why: "All night → para a." },
      { q: "O Jorge chega ___ escritório às 9h00.", opts: ["ao", "para o", "no"], why: "chegar + a → ao." },
      { q: "A que horas chegas ___ Lisboa?", opts: ["a", "para", "em"], why: "chegar + a. Lisboa has no article." },
    ],
    quiz2: [
      { t: "w", q: "Vou ___ o escritório às 8h00. (o dia todo)", a: ["para"], en: "I go to the office at 8.", why: "Muito tempo → para o." },
      { t: "w", q: "O João está de férias em Marrocos. Volta ___ Portugal amanhã. (mora em Portugal)", a: ["para"], en: "João is in Morocco. He's going back to Portugal tomorrow.", why: "Volta para viver → para." },
      { t: "w", q: "Chegamos sempre tarde ___ casa.", a: ["a"], en: "We always get home late.", why: "chegar a." },
      { t: "w", q: "Começo ___ trabalhar às 8 horas.", a: ["a"], en: "I start working at 8.", why: "começar a + verbo." },
      { t: "w", q: "Amanhã vou ___ Sevilha. Fico lá três dias.", a: ["a"], en: "Tomorrow I'm going to Seville. I'm staying three days.", why: "Pouco tempo → a." },
    ]
  },
  {
    id: "quando", title: "de manhã, à tarde, ao sábado, no sábado", sub: "Exercises L–N · Gramática C",
    gram: "p. 93 · ex. C",
    explain: `
      <p>Parts of the day: <span class="pt"><b>de</b> manhã · <b>à</b> tarde · <b>à</b> noite · <b>na</b> hora do almoço · <b>durante</b> a semana</span>.</p>
      <div class="hook"><div class="eyebrow">After a clock time: da</div>
        <span class="pt">Vou ao cinema <b>à</b> tarde.</span> but <span class="pt">Vou ao cinema às 2 <b>da</b> tarde.</span> Also <span class="pt">às oito <b>da</b> manhã, às dez <b>da</b> noite</span>.
      </div>
      <p><b>Days and o fim de semana:</b></p>
      <ul>
        <li><b>a</b> = every week (habit): <span class="pt"><b>À</b> 6.ª feira vou ao ginásio. <b>Ao</b> sábado jogo ténis.</span></li>
        <li><b>em</b> = once, this one time: <span class="pt"><b>Na</b> 6.ª feira faço um jantar em casa. <b>No</b> sábado vamos ao Brasil.</span></li>
      </ul>
      <p>From … to: <span class="pt"><b>das</b> oito <b>às</b> quatro</span> (de + as, a + as), <span class="pt"><b>até</b> às quatro</span> (until four).</p>
      <p>Written days: <span class="pt">2.ª feira = segunda-feira, 6.ª feira = sexta-feira</span>.</p>`,
    words: [W2S("de manhã", "in the morning"), W2S("à tarde", "in the afternoon"), W2S("às quatro da tarde", "at four in the afternoon"), W2S("ao sábado", "on Saturdays"),
      W2S("no sábado", "this Saturday"), W2S("das nove às cinco", "from nine to five"), W2S("durante a semana", "during the week")],
    links: [],
    hint: "de manhã, à tarde, à noite, na hora do almoço. Habit: ao sábado / à 6.ª. Once: no sábado / na 6.ª. das … às.",
    quiz: [
      { q: "Encontramo-nos às oito ___ manhã.", opts: ["da", "de", "na"], why: "After a clock time → da manhã." },
      { q: "___ manhã não trabalho.", opts: ["De", "Da", "À"], why: "de manhã." },
      { q: "___ hora do almoço vou a casa.", opts: ["Na", "No", "De"], why: "na hora do almoço." },
      { q: "Vou sempre ao cinema ___ segunda. (every week)", opts: ["à", "na", "em"], why: "Habit → à." },
      { q: "A Joana faz anos ___ segunda. (this Monday)", opts: ["na", "à", "da"], why: "Once → na." },
      { q: "Tenho uma aula ___ 5h00 ___ 7h00.", opts: ["das … às", "de … a", "na … à"], why: "das cinco às sete." },
      { q: "Não tenho tempo ___ a semana.", opts: ["durante", "na", "à"], why: "durante a semana." },
    ],
    quiz2: [
      { t: "w", q: "Chego a Lisboa às 4h00 ___ tarde.", a: ["da"], en: "I arrive in Lisbon at 4 in the afternoon.", why: "Depois da hora → da tarde." },
      { t: "w", q: "Normalmente, jogo ténis ___ 6.ª feira. (todas as semanas)", a: ["à"], en: "I usually play tennis on Fridays.", why: "Hábito → à." },
      { t: "w", q: "___ sexta, vou a Madrid. Volto no domingo. (só esta sexta)", a: ["Na", "Nesta"], en: "This Friday I'm going to Madrid. I'm back on Sunday.", why: "Uma vez → na." },
      { t: "w", q: "Vocês vão à festa da Ana ___ fim de semana? (este fim de semana)", a: ["no", "neste"], en: "Are you going to Ana's party this weekend?", why: "Uma vez → no." },
      { t: "w", q: "Trabalho ___ 9h00 às 17h00.", a: ["das"], en: "I work from 9 to 5.", why: "das … às." },
      { t: "w", q: "Depois ___ almoço tomo café.", a: ["do", "de"], en: "After lunch I have coffee.", why: "depois de + o = depois do." },
    ]
  }]
},
// ======================================================= U15
{
  id: "u15", num: "15", label: "Unidade 15 · pages 84–87", title: "Tenho uma vida saudável",
  sub: "Food, -er verbs, dormir, how often, todo / algum, mau / mal",
  source: "Passaporte para Português 1, Unidade 15 (pp. 84–87), Gramática p. 94",
  write: { task: "Tem uma vida saudável? Escreva 3–4 frases: o que come e bebe, e com que frequência.", model: "Como sempre fruta ao pequeno-almoço. Às vezes bebo vinho ao jantar. Nunca como fast food. Durmo sete horas por noite.", check: ["<b>sempre</b> depois do verbo", "<b>Nunca</b> + verbo, sem não", "-er: como, bebo; dormir: <b>durmo</b>"] },
  chunks: [
  {
    id: "comida", title: "Food: o que comes?", sub: "Exercises A–D",
    gram: "",
    explain: `
      <p>Food from the unit (A):</p>
      <ul>
        <li><span class="pt">a carne (vermelha)</span> (red) meat · <span class="pt">o frango</span> chicken · <span class="pt">o peixe</span> fish · <span class="pt">os ovos</span> eggs</li>
        <li><span class="pt">os legumes</span> vegetables · <span class="pt">a fruta</span> fruit · <span class="pt">a salada</span> salad · <span class="pt">a sopa</span> soup</li>
        <li><span class="pt">o pão</span> bread · <span class="pt">o arroz</span> rice · <span class="pt">as batatas</span> potatoes · <span class="pt">o queijo</span> cheese</li>
        <li><span class="pt">o azeite</span> olive oil · <span class="pt">a manteiga</span> butter · <span class="pt">o leite</span> milk</li>
      </ul>
      <p><b>The Portuguese diet (D):</b> <span class="pt">Os portugueses comem muito peixe e muitos legumes. Usam azeite, raramente manteiga. Bebem vinho tinto às refeições.</span></p>
      <div class="hook"><div class="eyebrow">Useful phrases</div>
        <span class="pt">fazer bem / mal à saúde</span> to be good / bad for your health<br>
        <span class="pt">estar com pressa = ter pressa</span> to be in a hurry · <span class="pt">viver = morar</span> to live
      </div>`,
    words: [W2S("a carne", "meat"), W2S("o frango", "chicken"), W2S("os legumes", "vegetables"), W2S("o azeite", "olive oil"), W2S("a manteiga", "butter"),
      W2S("a refeição", "meal"), W2S("Faz mal à saúde.", "It's bad for your health.")],
    links: [],
    hint: "carne, frango, peixe, ovos, legumes, fruta, pão, arroz, batatas, queijo, azeite, manteiga. fazer bem / mal à saúde.",
    quiz: [
      { q: "“o azeite” is…", opts: ["olive oil", "butter", "vinegar"], why: "a manteiga = butter." },
      { q: "“os legumes” are…", opts: ["vegetables", "fruit", "beans"], why: "a fruta = fruit." },
      { q: "“o frango” is…", opts: ["chicken", "fish", "pork"], why: "o peixe = fish." },
      { q: "Os portugueses usam muito…", opts: ["azeite", "manteiga", "leite"], why: "Exercise D: azeite, raramente manteiga." },
      { q: "Os cigarros fazem ___ à saúde.", opts: ["mal", "bem", "mau"], why: "fazer mal à saúde." },
      { q: "Estou com pressa = …", opts: ["Tenho pressa.", "Sou pressa.", "Faço pressa."], why: "estar com pressa = ter pressa." },
    ],
    quiz2: [
      { t: "w", q: "Os portugueses comem muito ___ e muitos legumes. (sardinha, bacalhau)", a: ["peixe"], en: "Portuguese people eat a lot of fish and vegetables.", why: "o peixe." },
      { t: "w", q: "Bebem vinho ___ às refeições. (não é branco)", a: ["tinto"], en: "They drink red wine with meals.", why: "vinho tinto." },
      { t: "w", q: "A fruta faz ___ à saúde.", a: ["bem"], en: "Fruit is good for your health.", why: "fazer bem ≠ fazer mal." },
      { t: "w", q: "Eu ___ em Lisboa. (viver)", a: ["vivo"], en: "I live in Lisbon.", why: "viver = morar. eu → vivo." },
    ]
  },
  {
    id: "beber", title: "-er verbs: bebo, comes, vive", sub: "Gramática B, C",
    gram: "p. 94 · ex. B, C",
    explain: `
      <p>Regular <b>-er</b> verbs: take off -er, add <b>-o, -es, -e, -emos, -em</b>. Model <b>beber</b> (to drink):</p>
      ${cj2(["bebo", "bebes", "bebe", "bebemos", "bebem"], ["drink", "drink", "drinks", "drink", "drink"])}
      <p>Same: <span class="pt">comer</span> (eat), <span class="pt">viver</span> (live), <span class="pt">aprender</span> (learn).</p>
      <div class="hook"><div class="eyebrow">-ar vs -er: swap the vowel</div>
        <span class="pt">falo, falas, fala, falamos, falam</span><br><span class="pt">bebo, bebes, bebe, bebemos, bebem</span><br>Only eu (-o) is the same.
      </div>
      <p>Spelling: <span class="pt">esquecer-se</span> → <span class="pt">esque<b>ç</b>o-me</span> (ç keeps the S sound before o).</p>
      <p><b>dormir</b> (to sleep) changes o → u only in eu:</p>
      ${cj2(["durmo", "dormes", "dorme", "dormimos", "dormem"], ["sleep", "sleep", "sleeps", "sleep", "sleep"])}`,
    words: [W2S("De manhã bebo chá.", "In the morning I drink tea."), W2S("Ele não bebe álcool.", "He doesn't drink alcohol."), W2S("Vives em Portugal?", "Do you live in Portugal?"),
      W2S("Não durmo bem.", "I don't sleep well."), W2S("Esqueço-me sempre.", "I always forget.")],
    links: [],
    hint: "-er: -o, -es, -e, -emos, -em (bebo, bebes, bebe, bebemos, bebem). dormir: durmo, dormes, dorme, dormimos, dormem.",
    quiz: [
      { q: "Ele não ___ álcool. (beber)", opts: ["bebe", "beba", "bebes"], why: "ele → -e." },
      { q: "Eu ___ numa cidade pequena. (viver)", opts: ["vivo", "vive", "viva"], why: "eu → -o." },
      { q: "Ela ___ cinco vezes por dia. (comer)", opts: ["come", "coma", "comes"], why: "ela → -e." },
      { q: "Vocês ___ café? (beber)", opts: ["bebem", "bebam", "bebemos"], why: "vocês → -em." },
      { q: "Não ___ bem. (eu / dormir)", opts: ["durmo", "dormo", "dorme"], why: "dormir: eu durmo." },
      { q: "___ normalmente 8 ou 9 horas. (nós / dormir)", opts: ["Dormimos", "Durmimos", "Dormemos"], why: "nós → dormimos (-ir)." },
    ],
    quiz2: [
      { t: "w", q: "___ em Portugal? (tu, viver)", a: ["Vives"], en: "Do you live in Portugal?", why: "tu → -es." },
      { t: "w", q: "Onde é que eles ___? (dormir)", a: ["dormem"], en: "Where do they sleep?", why: "eles → dormem." },
      { t: "w", q: "Quantas horas ___? (tu, dormir)", a: ["dormes"], en: "How many hours do you sleep?", why: "tu → dormes." },
      { t: "w", q: "Nós ___ muito peixe. (comer)", a: ["comemos"], en: "We eat a lot of fish.", why: "nós → -emos." },
      { t: "w", q: "Eu ___ sempre dos nomes. (esquecer-se)", a: ["esqueço-me"], en: "I always forget names.", why: "c → ç antes de o: esqueço-me." },
    ]
  },
  {
    id: "frequencia", title: "How often? sempre … nunca", sub: "Exercises H, J · Gramática E",
    gram: "p. 94 · ex. E",
    explain: `
      <p>From 100 % to 0 %:</p>
      <p><span class="pt">sempre → frequentemente → às vezes → raramente → quase nunca → nunca</span></p>
      <ul>
        <li><b>sempre</b> goes after the verb: <span class="pt">Acordo sempre cedo.</span></li>
        <li>The others go before or after the verb: <span class="pt">Às vezes vou ao cinema. Raramente ando de bicicleta.</span></li>
        <li><b>nunca</b> after the verb needs <b>não</b>: <span class="pt">Nunca vou ao cinema = Não vou nunca ao cinema.</span></li>
      </ul>
      <div class="hook ru-only"><div class="eyebrow">Trap for Russian speakers</div>
        In Russian, “never” always comes with “not” before the verb. In Portuguese, <b>nunca</b> before the verb is enough: <span class="pt">Nunca vou.</span> Never <i>Nunca não vou</i>. The não comes back only when nunca moves after the verb: <span class="pt">Não vou nunca.</span>
      </div>
      <div class="hook"><div class="eyebrow">me / te / se move again</div>
        <span class="pt">raramente, nunca, também, já, só</span> pull the pronoun before the verb: <span class="pt">Raramente <b>me</b> encontro com a Madalena. Nunca <b>me</b> deito tarde.</span><br>
        <span class="pt">às vezes</span> doesn't: <span class="pt">Às vezes encontro-me com o Jorge.</span>
      </div>
      <p><span class="pt">Bom fim de semana! — Igualmente!</span> Have a nice weekend! — Same to you! · <span class="pt">Obrigado! — De nada!</span> Thank you! — You're welcome!</p>`,
    words: [W2S("sempre", "always"), W2S("frequentemente", "often"), W2S("às vezes", "sometimes"), W2S("raramente", "rarely"), W2S("quase nunca", "hardly ever"), W2S("nunca", "never")],
    links: [],
    hint: "sempre > frequentemente > às vezes > raramente > quase nunca > nunca. sempre after the verb. nunca after the verb needs não.",
    quiz: [
      { q: "Which is the most often?", opts: ["frequentemente", "às vezes", "raramente"], why: "sempre > frequentemente > às vezes > raramente." },
      { q: "I always wake up early:", opts: ["Acordo sempre cedo.", "Sempre acordo cedo.", "Acordo cedo sempre não."], why: "sempre after the verb." },
      { q: "= Nunca vou ao cinema.", opts: ["Não vou nunca ao cinema.", "Vou nunca ao cinema.", "Não nunca vou ao cinema."], why: "nunca after the verb → não before it." },
      { q: "Raramente ___ com a Madalena.", opts: ["me encontro", "encontro-me", "encontro me"], why: "raramente → pronoun before." },
      { q: "Às vezes ___ com o Jorge.", opts: ["encontro-me", "me encontro", "encontro"], why: "às vezes doesn't move it." },
      { q: "Opposite of sempre:", opts: ["nunca", "raramente", "às vezes"], why: "100 % ↔ 0 %." },
    ],
    quiz2: [
      { t: "w", q: "Nunca ___ deito antes das 11 horas.", a: ["me"], en: "I never go to bed before 11.", why: "nunca → me antes do verbo." },
      { t: "w", q: "Não vou ___ ao ginásio. (0 %)", a: ["nunca"], en: "I never go to the gym.", why: "não … nunca." },
      { t: "w", q: "Ela ___-se Olga? (chamar)", a: ["chama"], en: "Is her name Olga?", why: "Pergunta sim/não → depois: chama-se." },
      { t: "w", q: "Não sei porque ___ levantas a esta hora.", a: ["te"], en: "I don't know why you get up at this time.", why: "porque → te antes do verbo." },
      { t: "order", q: "Ordene as palavras.", a: ["Acordo", "sempre", "cedo."], why: "sempre depois do verbo." },
    ]
  },
  {
    id: "todo", title: "todo, algum, mau or mal", sub: "Gramática A, D",
    gram: "p. 94 · ex. A, D",
    explain: `
      <p><b>todo</b> (all, every) and <b>algum</b> (some) agree with the noun. <b>todo</b> takes the article after it:</p>
      <ul>
        <li><span class="pt">todo o café · toda a água · todos os alunos · todas as noites</span></li>
        <li><span class="pt">algum café · alguma água · alguns dias · algumas vezes</span></li>
      </ul>
      <p><span class="pt">Bebo leite todos os dias.</span> I drink milk every day. <span class="pt">Tenho alguns amigos nesta cidade.</span></p>
      <div class="hook"><div class="eyebrow">mau / má vs mal</div>
        <b>mau / má</b> describes a noun (bad): <span class="pt">O teu cão é mau. Esta carne é má.</span><br>
        <b>mal</b> describes a verb (badly): <span class="pt">A minha avó vê mal. Os cigarros fazem mal à saúde.</span><br>
        Like English: a <i>bad</i> cook cooks <i>badly</i>. Opposites: bom ↔ mau, bem ↔ mal.
      </div>`,
    words: [W2S("todos os dias", "every day"), W2S("todas as manhãs", "every morning"), W2S("alguns amigos", "some friends"), W2S("algumas vezes", "a few times"),
      W2S("Esta carne é má.", "This meat is bad."), W2S("Vejo mal.", "I can't see well.")],
    links: [],
    hint: "todo o / toda a / todos os / todas as (+ article). algum / alguma / alguns / algumas. mau / má + noun, mal + verb.",
    quiz: [
      { q: "Tenho ___ amigos nesta cidade.", opts: ["alguns", "algumas", "algum"], why: "amigos = masc. plural." },
      { q: "Vou ao Porto ___ vezes por ano.", opts: ["algumas", "alguns", "alguma"], why: "vezes = fem. plural." },
      { q: "Ela bebe café ___ as manhãs.", opts: ["todas", "todos", "toda"], why: "as manhãs = fem. plural." },
      { q: "___ o meu dinheiro está aqui.", opts: ["Todo", "Toda", "Todos"], why: "o dinheiro = masc. singular." },
      { q: "A minha avó vê muito ___.", opts: ["mal", "mau", "má"], why: "With a verb → mal." },
      { q: "Esta carne é ___.", opts: ["má", "mal", "mau"], why: "a carne (fem.) → má." },
      { q: "O trabalho da Ana é ___.", opts: ["mau", "mal", "má"], why: "o trabalho (masc.) → mau." },
    ],
    quiz2: [
      { t: "w", q: "Bebo leite ___ os dias.", a: ["todos"], en: "I drink milk every day.", why: "os dias → todos." },
      { t: "w", q: "___ portugueses vivem fora de Portugal. (nem todos)", a: ["Alguns"], en: "Some Portuguese people live outside Portugal.", why: "portugueses → alguns." },
      { t: "w", q: "Os cigarros fazem ___ à saúde.", a: ["mal"], en: "Cigarettes are bad for your health.", why: "fazer mal: verbo → mal." },
      { t: "w", q: "O teu cão é muito ___.", a: ["mau"], en: "Your dog is very bad.", why: "o cão: nome masculino → mau." },
      { t: "w", q: "Leio ___ as noites.", a: ["todas"], en: "I read every night.", why: "as noites → todas." },
    ]
  }]
},
// ======================================================= U16
{
  id: "u16", num: "16", label: "Unidade 16 · pages 88–91", title: "Adoro comer fora",
  sub: "Restaurants, pôr / saber / querer / poder, where things are",
  source: "Passaporte para Português 1, Unidade 16 (pp. 88–91), Gramática p. 95, Português em Ação 4 (p. 96)",
  write: { task: "Está num restaurante. Escreva o diálogo com o empregado: a reserva, o prato, a bebida e a conta.", model: "— Boa noite, temos reserva em nome de Maria. — O que é que recomenda? — Quero o salmão grelhado e uma água fresca. — Pode trazer a conta, faz favor? Posso pagar com cartão?", check: ["<b>quero</b>", "<b>pode</b> / <b>posso</b> + infinitivo: pode trazer, posso pagar", "grelhado, assado concordam: a carne grelhad<b>a</b>"] },
  chunks: [
  {
    id: "ementa", title: "The menu: grelhado, assado, frito", sub: "Exercises C–G",
    gram: "",
    explain: `
      <p>How food is cooked (C):</p>
      <ul>
        <li><span class="pt">cozido</span> boiled · <span class="pt">frito</span> fried · <span class="pt">assado</span> roasted · <span class="pt">grelhado</span> grilled · <span class="pt">fumado</span> smoked</li>
        <li><span class="pt">ovos cozidos, batatas fritas, frango assado, salmão grelhado</span>. They agree like adjectives.</li>
      </ul>
      <p><b>A ementa</b> (the menu): <span class="pt">entradas / sopas</span> starters, <span class="pt">pratos de peixe / de carne</span> main dishes, <span class="pt">sobremesas</span> desserts.</p>
      <p>Typical dishes: <span class="pt">caldo-verde</span> (kale soup), <span class="pt">sardinhas assadas</span>, <span class="pt">bacalhau com natas</span>, <span class="pt">cozido à portuguesa</span>, <span class="pt">arroz-doce</span> (rice pudding), <span class="pt">gelado de limão</span>.</p>
      <p>Opposites (F, G): <span class="pt">aberto ≠ fechado · cheio ≠ vazio · forte ≠ fraco · frio ≠ quente · livre ≠ ocupado</span>.</p>`,
    words: [W2S("grelhado", "grilled"), W2S("assado", "roasted"), W2S("frito", "fried"), W2S("cozido", "boiled"), W2S("a ementa", "the menu"), W2S("a sobremesa", "dessert"),
      W2S("O restaurante está cheio.", "The restaurant is full.")],
    links: [],
    hint: "cozido, frito, assado, grelhado, fumado. aberto ≠ fechado, cheio ≠ vazio, forte ≠ fraco, frio ≠ quente, livre ≠ ocupado.",
    quiz: [
      { q: "“grelhado” means…", opts: ["grilled", "fried", "boiled"], why: "frito = fried, cozido = boiled." },
      { q: "Arroz-doce is a…", opts: ["sobremesa", "entrada", "prato de peixe"], why: "doce = sweet: a dessert." },
      { q: "Opposite of cheio:", opts: ["vazio", "fechado", "fraco"], why: "cheio ≠ vazio." },
      { q: "Opposite of livre (a table):", opts: ["ocupado", "fechado", "cheio"], why: "livre ≠ ocupado." },
      { q: "batatas ___ (fried)", opts: ["fritas", "fritos", "frita"], why: "batatas = fem. plural." },
      { q: "Opposite of aberto:", opts: ["fechado", "vazio", "frio"], why: "aberto ≠ fechado." },
    ],
    quiz2: [
      { t: "w", q: "O contrário de forte: ___", a: ["fraco"], why: "forte ≠ fraco." },
      { t: "w", q: "O contrário de frio: ___", a: ["quente"], why: "frio ≠ quente." },
      { t: "w", q: "Sardinhas ___ (na brasa)", a: ["assadas"], en: "Grilled sardines (on charcoal)", why: "sardinhas: feminino plural → assadas." },
      { t: "w", q: "Salmão ___ (na grelha)", a: ["grelhado"], en: "Grilled salmon", why: "o salmão → grelhado." },
      { t: "w", q: "O contrário de cheio: ___", a: ["vazio"], why: "cheio ≠ vazio." },
    ]
  },
  {
    id: "verbos16", title: "pôr, saber, querer, poder", sub: "Exercises H–J · Gramática A–D",
    gram: "p. 95 · ex. A–D",
    explain: `
      <p>Four irregular verbs. Learn the eu form first, it's the odd one:</p>
      <p><b>pôr</b> (to put):</p>
      ${cj2(["ponho", "pões", "põe", "pomos", "põem"], ["put", "put", "puts", "put", "put"])}
      <p><b>saber</b> (to know a fact; + verb = know how to: <span class="pt">Sei falar inglês.</span>):</p>
      ${cj2(["sei", "sabes", "sabe", "sabemos", "sabem"], ["know", "know", "knows", "know", "know"])}
      <p><b>querer</b> (to want):</p>
      ${cj2(["quero", "queres", "quer", "queremos", "querem"], ["want", "want", "wants", "want", "want"])}
      <p><b>poder</b> (can, may):</p>
      ${cj2(["posso", "podes", "pode", "podemos", "podem"], ["can", "can", "can", "can", "can"])}
      <div class="hook"><div class="eyebrow">Accents</div>
        <span class="pt">pôr</span> (verb) has ^, <span class="pt">por</span> (by, per) doesn't. <span class="pt">põe</span> (he) vs <span class="pt">põem</span> (they). <span class="pt">quer</span> has no -e: <i>ele quer</i>.
      </div>`,
    words: [W2S("Ponho a mesa.", "I set the table."), W2S("Sabes onde fica?", "Do you know where it is?"), W2S("Quero o bacalhau.", "I want the cod."), W2S("Posso estacionar aqui?", "Can I park here?")],
    links: [],
    hint: "pôr: ponho, pões, põe, pomos, põem. saber: sei, sabes, sabe… querer: quero, queres, quer… poder: posso, podes, pode…",
    quiz: [
      { q: "Eu ___ o casaco na cadeira. (pôr)", opts: ["ponho", "pono", "pôo"], why: "pôr: eu ponho." },
      { q: "Ela ___ açúcar no café. (pôr)", opts: ["põe", "põem", "pões"], why: "ela → põe." },
      { q: "___ onde é o restaurante? (tu / saber)", opts: ["Sabes", "Sabe", "Sei"], why: "tu → sabes." },
      { q: "Ele ___ um café. (querer)", opts: ["quer", "quere", "queres"], why: "ele → quer (no -e)." },
      { q: "Eu não ___ ir hoje. (poder)", opts: ["posso", "podo", "pode"], why: "poder: eu posso." },
      { q: "Nós ___ pagar com cartão? (poder)", opts: ["podemos", "possamos", "podem"], why: "nós → podemos." },
      { q: "Eu não ___. (saber)", opts: ["sei", "sabo", "sabe"], why: "saber: eu sei." },
    ],
    quiz2: [
      { t: "w", q: "Eles ___ os livros na mesa. (pôr)", a: ["põem"], en: "They put the books on the table.", why: "eles → põem." },
      { t: "w", q: "Nós ___ falar inglês. (saber)", a: ["sabemos"], en: "We can speak English.", why: "nós → sabemos." },
      { t: "w", q: "Vocês ___ sobremesa? (querer)", a: ["querem"], en: "Do you want dessert?", why: "vocês → querem." },
      { t: "w", q: "Tu ___ desligar a televisão? (poder)", a: ["podes"], en: "Can you turn off the TV?", why: "tu → podes." },
      { t: "w", q: "Ele ___ visitar o Japão. (querer)", a: ["quer"], en: "He wants to visit Japan.", why: "ele → quer (sem -e)." },
    ]
  },
  {
    id: "poder", title: "Pode? Can I? Não pode!", sub: "Exercises K, L",
    gram: "",
    explain: `
      <p><b>poder</b> + verb has three jobs:</p>
      <ul>
        <li><b>possible or not</b>: <span class="pt">Ele quer visitar o Japão, mas não pode porque não tem dinheiro.</span></li>
        <li><b>asking for something</b>: <span class="pt">Podes desligar a televisão? Pode trazer a conta, faz favor?</span></li>
        <li><b>allowed or not</b>: <span class="pt">Posso estacionar aqui? — Não, não pode.</span> <span class="pt">Não pode fumar aqui.</span></li>
      </ul>
      <p>The verb after <b>poder</b> stays in the infinitive (the -r form): <span class="pt">pode usar, podem beber, posso pagar</span>.</p>
      <div class="hook"><div class="eyebrow">Polite</div>
        <span class="pt">Pode ser o mesmo.</span> The same for me. · <span class="pt">Boa ideia!</span> · <span class="pt">Claro! / Com certeza!</span> Of course!
      </div>`,
    words: [W2S("Posso estacionar aqui?", "Can I park here?"), W2S("Não pode fumar aqui.", "You can't smoke here."), W2S("Podes desligar a televisão?", "Can you turn off the TV?"),
      W2S("Pode ser o mesmo.", "The same for me."), W2S("Com certeza!", "Of course!")],
    links: [],
    hint: "poder + infinitive: possible, request, permission. Não pode + verb = it's not allowed.",
    quiz: [
      { q: "A sign with a crossed-out cigarette:", opts: ["Não pode fumar aqui.", "Pode fumar aqui.", "Não sabe fumar aqui."], why: "Not allowed → não pode." },
      { q: "Elas querem fazer uma sopa, mas não ___ porque não têm legumes.", opts: ["podem", "sabem", "querem"], why: "Not possible → não podem." },
      { q: "Ele quer visitar o Japão, mas não pode porque…", opts: ["não tem dinheiro", "quer ir", "fala japonês"], why: "Exercise K." },
      { q: "A Ana não pode ___ aqui.", opts: ["estacionar", "estaciona", "estacionas"], why: "After poder → infinitive." },
      { q: "— E para a senhora? — ___", opts: ["Pode ser o mesmo.", "Pode fumar.", "Não posso."], why: "Ordering the same dish." },
    ],
    quiz2: [
      { t: "w", q: "Elas ___ beber água aqui. (é permitido)", a: ["podem"], en: "They can drink water here.", why: "elas → podem." },
      { t: "w", q: "O Diogo não ___ usar esta casa de banho. (não é permitido)", a: ["pode"], en: "Diogo can't use this toilet.", why: "ele → pode." },
      { t: "w", q: "Ela quer descansar, mas não ___ porque tem dois filhos pequenos.", a: ["pode"], en: "She wants to rest, but she can't because she has two small children.", why: "Não é possível → não pode." },
      { t: "w", q: "O Rui pode ___ o telemóvel aqui. (usar)", a: ["usar"], en: "Rui can use his phone here.", why: "poder + infinitivo." },
    ]
  },
  {
    id: "lugar", title: "Where is the cat? atrás de, em cima de…", sub: "Exercise M · Gramática E",
    gram: "p. 95 · ex. E",
    explain: `
      <p>Place phrases. All end in <b>de</b>, which joins the article (de + a = da, de + o = do):</p>
      <ul>
        <li><span class="pt">atrás de</span> behind · <span class="pt">em frente de</span> in front of</li>
        <li><span class="pt">ao lado de</span> next to · <span class="pt">entre … e …</span> between (no de!)</li>
        <li><span class="pt">em cima de</span> on top of · <span class="pt">debaixo de</span> under · <span class="pt">dentro de</span> inside</li>
      </ul>
      <p><span class="pt">O gato está atrás da mala. O gato está debaixo da mala. O gato está entre a mala e a cadeira.</span></p>
      <div class="hook"><div class="eyebrow">em = inside OR on top</div>
        <span class="pt">A carteira está na mala</span> = dentro da mala (inside).<br>
        <span class="pt">O livro está na mesa</span> = em cima da mesa (on top).
      </div>`,
    words: [W2S("atrás de", "behind"), W2S("em frente de", "in front of"), W2S("ao lado de", "next to"), W2S("em cima de", "on top of"), W2S("debaixo de", "under"),
      W2S("dentro de", "inside"), W2S("entre", "between")],
    links: [],
    hint: "atrás de, em frente de, ao lado de, em cima de, debaixo de, dentro de (+ o / a = do / da). entre … e … has no de.",
    quiz: [
      { q: "O gato está ___ da mala. (on top)", opts: ["em cima", "debaixo", "dentro"], why: "em cima de = on top." },
      { q: "O gato está ___ a mala e a cadeira.", opts: ["entre", "ao lado", "atrás"], why: "entre … e …" },
      { q: "O cão está debaixo ___ cadeira.", opts: ["da", "do", "de"], why: "a cadeira → de + a = da." },
      { q: "O carro está em frente ___ banco.", opts: ["do", "da", "no"], why: "o banco → do." },
      { q: "A carteira está na mala = …", opts: ["dentro da mala", "em cima da mala", "atrás da mala"], why: "em with a bag = inside." },
      { q: "“ao lado de” means…", opts: ["next to", "behind", "under"], why: "lado = side." },
    ],
    quiz2: [
      { t: "w", q: "O gato está atrás ___ mala.", a: ["da"], en: "The cat is behind the suitcase.", why: "a mala → de + a = da." },
      { t: "w", q: "O carro está em cima ___ passeio.", a: ["do"], en: "The car is on the pavement.", why: "o passeio → do." },
      { t: "w", q: "A farmácia fica ___ lado do banco.", a: ["ao"], en: "The pharmacy is next to the bank.", why: "ao lado de." },
      { t: "w", q: "O livro está ___ mesa. (= em cima da mesa)", a: ["na"], en: "The book is on the table.", why: "em + a = na." },
    ]
  },
  {
    id: "restaurante", title: "Português em ação 4: No restaurante", sub: "p. 96",
    gram: "",
    explain: `
      <p>Tastes: <span class="pt">salgado</span> salty · <span class="pt">picante</span> spicy · <span class="pt">doce</span> sweet · <span class="pt">amargo</span> bitter · <span class="pt">saboroso</span> tasty.</p>
      <p>The dialogue:</p>
      <ul>
        <li><span class="pt">Boa noite. Quantas pessoas são? — Duas. Temos reserva em nome de Raquel Vaz.</span></li>
        <li><span class="pt">Aqui está a ementa. — O que é que recomenda?</span> What do you recommend?</li>
        <li><span class="pt">O bacalhau está muito bom hoje. — Não está salgado? — Não. Está muito saboroso.</span></li>
        <li><span class="pt">E para beber? — Vinho tinto.</span> · <span class="pt">Querem sobremesa?</span></li>
        <li><span class="pt">Pode trazer a conta, faz favor? Podemos pagar com cartão? — Com certeza.</span></li>
      </ul>`,
    words: [W2S("Temos reserva.", "We have a booking."), W2S("O que é que recomenda?", "What do you recommend?"), W2S("Não está salgado?", "Isn't it salty?"), W2S("E para beber?", "And to drink?"),
      W2S("Querem sobremesa?", "Would you like dessert?"), W2S("Podemos pagar com cartão?", "Can we pay by card?")],
    links: [],
    hint: "salgado, picante, doce, amargo. a reserva, a ementa, a sobremesa, a conta, pagar com cartão.",
    quiz: [
      { q: "Chocolate is…", opts: ["doce", "salgado", "picante"], why: "doce = sweet." },
      { q: "Chili peppers are…", opts: ["picantes", "amargos", "doces"], why: "picante = spicy." },
      { q: "Coffee beans are…", opts: ["amargos", "salgados", "doces"], why: "amargo = bitter." },
      { q: "You booked a table:", opts: ["Temos reserva.", "Temos a conta.", "Temos a ementa."], why: "a reserva." },
      { q: "“O que é que recomenda?” asks…", opts: ["what the waiter suggests", "how much it costs", "where the toilet is"], why: "recomendar = recommend." },
    ],
    quiz2: [
      { t: "w", q: "Faz favor. Aqui está a ___. (a lista dos pratos)", a: ["ementa"], en: "Here you are. Here's the menu.", why: "a ementa." },
      { t: "w", q: "O bacalhau não está muito ___? (com muito sal)", a: ["salgado"], en: "Isn't the cod very salty?", why: "salgado." },
      { t: "w", q: "Querem ___? Temos um gelado de limão muito bom.", a: ["sobremesa"], en: "Would you like dessert?", why: "a sobremesa." },
      { t: "w", q: "Podemos ___ com cartão?", a: ["pagar"], en: "Can we pay by card?", why: "poder + infinitivo." },
    ]
  }]
},
// ======================================================= U17
{
  id: "u17", num: "17", label: "Unidade 17 · pages 98–101", title: "Tomo sempre o pequeno-almoço",
  sub: "Breakfast, shopping for food, deste / nesta, há or está, uns / umas",
  source: "Passaporte para Português 1, Unidade 17 (pp. 98–101), Gramática p. 114 (from the teacher's book)",
  write: { task: "O que é que come ao pequeno-almoço? E o que há no seu frigorífico agora? Escreva 3–4 frases.", model: "Ao pequeno-almoço como uma torrada e bebo café. No meu frigorífico há leite, uns iogurtes e umas maçãs. Não há queijo.", check: ["<b>há</b> + coisa, sem o / a: há leite, há uns iogurtes", "<b>uns</b> / <b>umas</b> = alguns / algumas", "<b>ao</b> pequeno-almoço"] },
  chunks: [
  {
    id: "pequeno", title: "Breakfast and food shopping", sub: "Exercises A–F",
    gram: "",
    explain: `
      <p>Meals: <span class="pt">o pequeno-almoço</span> breakfast · <span class="pt">o almoço</span> lunch · <span class="pt">o lanche</span> afternoon snack (not lunch!) · <span class="pt">o jantar</span> dinner.</p>
      <p>Breakfast (A): <span class="pt">a torrada</span> toast · <span class="pt">o doce de morango</span> strawberry jam · <span class="pt">os cereais</span> · <span class="pt">o iogurte</span> · <span class="pt">o fiambre</span> ham · <span class="pt">as salsichas</span> · <span class="pt">a sandes</span> sandwich · <span class="pt">o chocolate quente</span>.</p>
      <p><span class="pt">O que é que comes ao pequeno-almoço? — Normalmente, como cereais e bebo café.</span></p>
      <p>Packaging (E): <span class="pt">uma lata</span> can · <span class="pt">uma garrafa</span> bottle · <span class="pt">um pacote</span> pack · <span class="pt">uma caixa</span> box · <span class="pt">um saco</span> bag.</p>
      <p>Shops (F): <span class="pt">uma mercearia</span> grocery · <span class="pt">um mercado</span> market · <span class="pt">um supermercado</span>.</p>
      <p>At the shop: <span class="pt">Há limões? — Há. — A como são?</span> How much per kilo? <span class="pt">— A setenta cêntimos o quilo. — Então, levo meio quilo. — E mais? — É só, obrigada. — Quer um saco?</span></p>
      <div class="hook"><div class="eyebrow">Queria… = polite I'd like</div>
        <span class="pt">Queria meia dose de carne de porco.</span> In shops and restaurants <span class="pt">Queria</span> sounds softer than <span class="pt">Quero</span>.
      </div>`,
    words: [W2S("o pequeno-almoço", "breakfast"), W2S("a torrada", "toast"), W2S("o lanche", "afternoon snack"), W2S("uma lata de cerveja", "a can of beer"), W2S("uma garrafa de vinho", "a bottle of wine"),
      W2S("A como são?", "How much are they (per kilo)?"), W2S("Queria meio quilo.", "I'd like half a kilo.")],
    links: [],
    hint: "lanche = afternoon snack. lata, garrafa, pacote, caixa, saco. A como são? = price per kilo. Queria… = polite I'd like.",
    quiz: [
      { q: "“o lanche” is…", opts: ["an afternoon snack", "lunch", "breakfast"], why: "lunch = o almoço." },
      { q: "Beer in a can:", opts: ["uma lata de cerveja", "um pacote de cerveja", "uma caixa de cerveja"], why: "lata = can." },
      { q: "Wine comes in…", opts: ["uma garrafa", "um saco", "um pacote"], why: "garrafa = bottle." },
      { q: "“A como são?” asks…", opts: ["the price per kilo", "where they are", "how many there are"], why: "Market language." },
      { q: "Most polite in a shop:", opts: ["Queria um quilo de batatas.", "Dá um quilo de batatas.", "Quero já batatas."], why: "Queria = I'd like." },
      { q: "“É só, obrigada.” means…", opts: ["That's all, thanks.", "It's alone, thanks.", "Only you, thanks."], why: "só = only." },
    ],
    quiz2: [
      { t: "w", q: "Ao pequeno-almoço como uma ___ com doce de laranja. (pão quente)", a: ["torrada"], en: "For breakfast I have toast with orange jam.", why: "a torrada." },
      { t: "w", q: "— Quer um ___? — Sim, faz favor. (para levar as compras)", a: ["saco"], en: "Do you want a bag? — Yes, please.", why: "um saco." },
      { t: "w", q: "Um ___ de leite. (de cartão)", a: ["pacote"], en: "A carton of milk.", why: "um pacote." },
      { t: "w", q: "Onde é que compras comida? — Num ___.", a: ["supermercado", "mercado"], en: "Where do you buy food? — In a supermarket.", why: "num supermercado." },
    ]
  },
  {
    id: "deste", title: "deste, nesta, daquele", sub: "Exercises G, H · Gramática A",
    gram: "p. 114 · ex. A",
    explain: `
      <p>You know <span class="pt">de + o = do</span> and <span class="pt">em + a = na</span>. <b>de</b> and <b>em</b> glue to <b>este / esse / aquele</b> the same way:</p>
      <ul>
        <li><b>de</b>: <span class="pt">deste, desta, destes, destas · desse, dessa… · daquele, daquela…</span></li>
        <li><b>em</b>: <span class="pt">neste, nesta… · nesse, nessa… · naquele, naquela…</span></li>
        <li><b>a</b> glues only to aquele: <span class="pt">a + aquele = àquele</span>, <span class="pt">a + aquela = àquela</span>.</li>
      </ul>
      <p>From the dialogue (G): <span class="pt">Gostas <b>deste</b> vinho? — <b>Desse</b>? Não muito. — Acho que <b>nesta</b> loja não têm Chaminé. — Está ali, atrás <b>daquelas</b> caixas.</span></p>
      <p><b>Step 1.</b> Which word comes before? (gostar <b>de</b>, estar <b>em</b>, ir <b>a</b>) <b>Step 2.</b> Which one: este / esse / aquele, and agree with the noun. <b>Step 3.</b> Glue.</p>`,
    words: [W2S("Gostas deste vinho?", "Do you like this wine?"), W2S("nesta loja", "in this shop"), W2S("atrás daquelas caixas", "behind those boxes"), W2S("Não quero ir àquele restaurante.", "I don't want to go to that restaurant.")],
    links: [],
    hint: "de + este = deste, em + esta = nesta, de + aquelas = daquelas, a + aquele = àquele.",
    quiz: [
      { q: "O que está ___ caixa? (em + esta)", opts: ["nesta", "desta", "nessa"], why: "em + esta = nesta." },
      { q: "Não me lembro ___ homem. (de + aquele)", opts: ["daquele", "naquele", "àquele"], why: "lembrar-se de → daquele." },
      { q: "Quem está ___ quarto? (em + esse)", opts: ["nesse", "desse", "neste"], why: "em + esse = nesse." },
      { q: "Esqueço-me sempre ___ chave. (de + esta)", opts: ["desta", "nesta", "deste"], why: "esquecer-se de → desta." },
      { q: "Não quero ir ___ restaurante. (a + aquele)", opts: ["àquele", "aquele", "naquele"], why: "a + aquele = àquele." },
      { q: "Trabalho ___ hospital. (em + esse)", opts: ["nesse", "desse", "esse"], why: "trabalhar em → nesse." },
    ],
    quiz2: [
      { t: "w", q: "nesta = em + ___", a: ["esta"], why: "em + esta." },
      { t: "w", q: "deste = de + ___", a: ["este"], why: "de + este." },
      { t: "w", q: "Susana, gostas ___ vinho? (este)", a: ["deste"], en: "Susana, do you like this wine?", why: "gostar de + este = deste." },
      { t: "w", q: "Está ali, atrás ___ caixas. (aquelas)", a: ["daquelas"], en: "It's over there, behind those boxes.", why: "de + aquelas = daquelas." },
      { t: "w", q: "Moro ___ casa. (esta)", a: ["nesta"], en: "I live in this house.", why: "morar em + esta = nesta." },
    ]
  },
  {
    id: "ha", title: "Há pão? há or está?", sub: "Exercises I–M · Gramática B, C",
    gram: "p. 114 · ex. B, C",
    explain: `
      <p><b>há</b> (from haver) = there is / there are. One form for both:</p>
      <ul>
        <li><span class="pt">Há pão. Há limões. Não há café. O que é que há?</span></li>
        <li>After <b>há</b>: no “the”. <span class="pt">Na minha mesa há <b>um</b> livro.</span></li>
      </ul>
      <p><b>há or estar?</b></p>
      <ul>
        <li><b>há</b> = does it exist here? <span class="pt">O que é que há na mesa? — Há um livro.</span></li>
        <li><b>estar</b> = where is this one thing? <span class="pt">Onde está o livro? — O livro está na mesa.</span></li>
      </ul>
      <div class="hook"><div class="eyebrow">Quick test</div>
        “the” + noun (o livro, as chaves) → <b>está / estão</b>. a / some / nothing (um livro, pão) → <b>há</b>.
      </div>
      <p><b>uns / umas</b> = plural of um / uma (some): <span class="pt">Há <b>umas</b> batatas e <b>uns</b> iogurtes.</span> Close to <span class="pt">alguns / algumas</span>.</p>`,
    words: [W2S("Há pão?", "Is there any bread?"), W2S("Já não há.", "There's none left."), W2S("O que é que há?", "What is there?"), W2S("O livro está na mesa.", "The book is on the table."),
      W2S("umas batatas", "some potatoes"), W2S("uns tomates", "some tomatoes")],
    links: [],
    hint: "há = there is / are (no “the” after it). está / estão = where a known thing is (o / a …). uns / umas = some.",
    quiz: [
      { q: "___ pão? (Is there any bread?)", opts: ["Há", "Está", "É"], why: "Existence → há." },
      { q: "Onde ___ as chaves?", opts: ["estão", "há", "está"], why: "as chaves (known, plural) → estão." },
      { q: "Na fotografia 3 ___ peixe e azeitonas.", opts: ["há", "está", "estão"], why: "No “the” → há." },
      { q: "O livro ___ na mesa.", opts: ["está", "há", "é"], why: "o livro → está." },
      { q: "Há ___ batatas. (some)", opts: ["umas", "uns", "as"], why: "batatas = fem. plural → umas." },
      { q: "Há ___ iogurtes. (some)", opts: ["uns", "umas", "os"], why: "iogurtes = masc. plural → uns." },
      { q: "Queria carne de porco. — Já não ___.", opts: ["há", "está", "é"], why: "There's none left → já não há." },
    ],
    quiz2: [
      { t: "w", q: "Não ___ fruta nesta mercearia.", a: ["há"], en: "There's no fruit in this grocery shop.", why: "Existe? → há." },
      { t: "w", q: "Onde ___ o meu telemóvel?", a: ["está"], en: "Where's my phone?", why: "o telemóvel → está." },
      { t: "w", q: "Os teus óculos ___ em cima da mesa.", a: ["estão"], en: "Your glasses are on the table.", why: "os óculos (plural) → estão." },
      { t: "w", q: "No frigorífico há ___ tomates. (plural de um)", a: ["uns", "alguns"], en: "There are some tomatoes in the fridge.", why: "tomates → uns." },
      { t: "w", q: "Há ___ cervejas no frigorífico. (plural de uma)", a: ["umas", "algumas"], en: "There are some beers in the fridge.", why: "cervejas → umas." },
    ]
  }]
},
];

const COURSE2 = [
  { lesson: "u11" }, { lesson: "u12" },
  { lesson: "u13" }, { lesson: "u14" }, { lesson: "u15" },
  { exam: ["u11", "u12", "u13", "u14", "u15"], title: "Exame · Unidades 11–15", sub: "15 mixed questions from units 11–15" },
  { lesson: "u16" }, { lesson: "u17" },
];

// Verbs trainer, stage 2: [infinitive, English, eu, tu, ele, nós, eles, unit, irregular?]
const VERBS2 = [
  ["ir", "to go", "vou", "vais", "vai", "vamos", "vão", 11, true],
  ["adorar", "to love", "adoro", "adoras", "adora", "adoramos", "adoram", 11, false],
  ["detestar", "to hate", "detesto", "detestas", "detesta", "detestamos", "detestam", 11, false],
  ["jogar", "to play (a game)", "jogo", "jogas", "joga", "jogamos", "jogam", 11, false],
  ["passar", "to spend (time)", "passo", "passas", "passa", "passamos", "passam", 11, false],
  ["tomar", "to have (a drink)", "tomo", "tomas", "toma", "tomamos", "tomam", 12, false],
  ["apanhar", "to catch", "apanho", "apanhas", "apanha", "apanhamos", "apanham", 12, false],
  ["estacionar", "to park", "estaciono", "estacionas", "estaciona", "estacionamos", "estacionam", 12, false],
  ["pagar", "to pay", "pago", "pagas", "paga", "pagamos", "pagam", 12, false],
  ["procurar", "to look for", "procuro", "procuras", "procura", "procuramos", "procuram", 12, false],
  ["fazer", "to do, to make", "faço", "fazes", "faz", "fazemos", "fazem", 13, true],
  ["durar", "to last", "duro", "duras", "dura", "duramos", "duram", 13, false],
  ["acordar", "to wake up", "acordo", "acordas", "acorda", "acordamos", "acordam", 14, false],
  ["levantar-se", "to get up", "levanto-me", "levantas-te", "levanta-se", "levantamo-nos", "levantam-se", 14, false],
  ["deitar-se", "to go to bed", "deito-me", "deitas-te", "deita-se", "deitamo-nos", "deitam-se", 14, false],
  ["voltar", "to go back", "volto", "voltas", "volta", "voltamos", "voltam", 14, false],
  ["chegar", "to arrive", "chego", "chegas", "chega", "chegamos", "chegam", 14, false],
  ["começar", "to start", "começo", "começas", "começa", "começamos", "começam", 14, false],
  ["acabar", "to finish", "acabo", "acabas", "acaba", "acabamos", "acabam", 14, false],
  ["beber", "to drink", "bebo", "bebes", "bebe", "bebemos", "bebem", 15, false],
  ["comer", "to eat", "como", "comes", "come", "comemos", "comem", 15, false],
  ["viver", "to live", "vivo", "vives", "vive", "vivemos", "vivem", 15, false],
  ["dormir", "to sleep", "durmo", "dormes", "dorme", "dormimos", "dormem", 15, true],
  ["pôr", "to put", "ponho", "pões", "põe", "pomos", "põem", 16, true],
  ["saber", "to know (a fact)", "sei", "sabes", "sabe", "sabemos", "sabem", 16, true],
  ["querer", "to want", "quero", "queres", "quer", "queremos", "querem", 16, true],
  ["poder", "can, may", "posso", "podes", "pode", "podemos", "podem", 16, true],
];

// Verbos Level 2 / 3 sentences for stage 2 verbs (merged into VREST / VCTX / EN_VERB / EN_REST in index.html)
const EN_VERB2 = { beber: "drink", comer: "eat", viver: "live", dormir: "sleep", querer: "want", saber: "know", fazer: "do", chegar: "arrive", começar: "start", acabar: "finish", ir: "go", adorar: "love", detestar: "hate", jogar: "play", passar: "spend", tomar: "have", apanhar: "catch", estacionar: "park", pagar: "pay" };
const VREST2 = {
  ir: ["ao cinema", "à praia", "às compras"], jogar: ["ténis", "futebol"], passar: ["férias no Algarve"], tomar: ["café", "banho no mar"],
  apanhar: ["sol", "o autocarro"], estacionar: ["o carro na rua"], pagar: ["a conta"], adorar: ["animais"], detestar: ["futebol"],
  fazer: ["compras", "tarefas domésticas"], chegar: ["a casa às sete"],
  beber: ["água", "vinho tinto"], comer: ["peixe", "muita fruta"], viver: ["em Lisboa"], querer: ["um café"], saber: ["a morada"],
};
const EN_REST2 = { "ao cinema": "to the cinema", "à praia": "to the beach", "às compras": "shopping", "ténis": "tennis", "futebol": "football", "férias no Algarve": "holidays in the Algarve",
  "café": "coffee", "banho no mar": "a swim in the sea", "sol": "the sun", "o autocarro": "the bus", "o carro na rua": "the car on the street", "a conta": "the bill", "animais": "animals", "compras": "the shopping", "tarefas domésticas": "housework", "a casa às sete": "home at seven", "água": "water", "vinho tinto": "red wine", "peixe": "fish", "muita fruta": "a lot of fruit", "um café": "a coffee", "a morada": "the address" };
// [rest, English, other verbs that also fit, plural only]
const VCTX2 = {
  ir: [["ao cinema à noite", "to the cinema at night"], ["às compras ao sábado", "shopping on Saturdays"]],
  jogar: [["ténis ao domingo", "tennis on Sundays"]],
  passar: [["as férias no Algarve", "the holidays in the Algarve"]],
  tomar: [["café depois do almoço", "coffee after lunch", ["beber"]]],
  apanhar: [["sol na praia", "sun on the beach"]],
  estacionar: [["o carro no passeio", "the car on the pavement"]],
  pagar: [["a conta com cartão", "the bill by card"]],
  fazer: [["compras ao sábado", "the shopping on Saturdays"], ["tarefas domésticas ao domingo", "housework on Sundays"]],
  chegar: [["ao escritório às nove", "at the office at nine"]],
  começar: [["a trabalhar às oito", "work at eight"]],
  beber: [["vinho tinto ao jantar", "red wine at dinner", ["tomar"]]],
  comer: [["sopa ao almoço", "soup at lunch"]],
  dormir: [["oito horas por noite", "eight hours a night"]],
};

// Like stage 1 (WRITE in extras2.js): the first two typing questions of Level 2 also go into Level 1,
// so Level 1 and Workbook "Fill in" have typing tasks too.
LESSONS2.forEach(l => l.chunks.forEach(c => {
  const w = (c.quiz2 || []).filter(q => q.t === "w").slice(0, 2);
  c.quiz2 = c.quiz2.filter(q => !w.includes(q)); c.quiz.push(...w);
  // Level 2 is Portuguese only: no English hint, translation or instructions (see index.html quiz())
  c.quiz2.forEach(q => { q.pt = true; });
}));

// Generated by vocab/make_words2.py (workbook p. 33 list, units 11–12 + Português em Ação 3). Edit the script, not this block.
const WORDS2 = [{"id": "adorar-11", "w": "adorar", "art": "", "u": "11", "en": "to love", "ru": "обожать", "pos": "verb", "s": "Eu [[adoro]] ir à praia no verão.", "a": ["adoro"], "sen": "I love going to the beach in summer.", "sru": "Я обожаю ходить на пляж летом."}, {"id": "detestar-11", "w": "detestar", "art": "", "u": "11", "en": "to hate", "ru": "ненавидеть", "pos": "verb", "s": "O Rui [[detesta]] ver futebol na televisão.", "a": ["detesta"], "sen": "Rui hates watching football on TV.", "sru": "Руи терпеть не может смотреть футбол по телевизору."}, {"id": "ir-11", "w": "ir", "art": "", "u": "11", "en": "to go", "ru": "идти, ехать", "pos": "verb", "s": "Nós [[vamos]] ao cinema no sábado.", "a": ["vamos"], "sen": "We're going to the cinema on Saturday.", "sru": "Мы идём в кино в субботу."}, {"id": "jogar-11", "w": "jogar", "art": "", "u": "11", "en": "to play (a game)", "ru": "играть", "pos": "verb", "s": "Ao domingo [[jogo]] ténis com o meu irmão.", "a": ["jogo"], "sen": "On Sundays I play tennis with my brother.", "sru": "По воскресеньям я играю в теннис с братом."}, {"id": "passar-11", "w": "passar", "art": "", "u": "11", "en": "to spend (time)", "ru": "проводить (время)", "pos": "verb", "s": "Onde é que [[passas]] as férias?", "a": ["passas"], "sen": "Where do you spend your holidays?", "sru": "Где ты проводишь отпуск?"}, {"id": "animal-o-11", "w": "animal", "art": "o", "u": "11", "en": "animal", "ru": "животное", "pos": "noun", "s": "O cão é o meu [[animal]] preferido.", "a": ["animal"], "sen": "The dog is my favourite animal.", "sru": "Собака — моё любимое животное."}, {"id": "bar-o-11", "w": "bar", "art": "o", "u": "11", "en": "bar", "ru": "бар", "pos": "noun", "s": "À noite vamos a um [[bar]] no centro.", "a": ["bar"], "sen": "At night we go to a bar in the centre.", "sru": "Вечером мы идём в бар в центре."}, {"id": "cafe-o-11", "w": "café", "art": "o", "u": "11", "en": "café; coffee", "ru": "кафе; кофе", "pos": "noun", "s": "Tomo um [[café]] depois do almoço.", "a": ["café"], "sen": "I have a coffee after lunch.", "sru": "Я пью кофе после обеда."}, {"id": "cao-o-11", "w": "cão", "art": "o", "u": "11", "en": "dog", "ru": "собака", "pos": "noun", "s": "Tenho um [[cão]] e dois gatos.", "a": ["cão"], "sen": "I have a dog and two cats.", "sru": "У меня собака и две кошки."}, {"id": "cinema-o-11", "w": "cinema", "art": "o", "u": "11", "en": "cinema", "ru": "кино (кинотеатр)", "pos": "noun", "s": "Vais ao [[cinema]] hoje à noite?", "a": ["cinema"], "sen": "Are you going to the cinema tonight?", "sru": "Ты идёшь в кино сегодня вечером?"}, {"id": "clube-de-futebol-o-11", "w": "clube de futebol", "art": "o", "u": "11", "en": "football club", "ru": "футбольный клуб", "pos": "noun", "s": "O Benfica é um [[clube de futebol]] de Lisboa.", "a": ["clube de futebol"], "sen": "Benfica is a football club from Lisbon.", "sru": "«Бенфика» — футбольный клуб из Лиссабона."}, {"id": "comida-a-11", "w": "comida", "art": "a", "u": "11", "en": "food", "ru": "еда", "pos": "noun", "s": "Gosto muito de [[comida]] italiana.", "a": ["comida"], "sen": "I really like Italian food.", "sru": "Я очень люблю итальянскую еду."}, {"id": "compras-as-11", "w": "compras", "art": "as", "u": "11", "en": "shopping", "ru": "покупки", "pos": "noun", "s": "Ao sábado vou às [[compras]].", "a": ["compras"], "sen": "On Saturdays I go shopping.", "sru": "По субботам я хожу за покупками."}, {"id": "desporto-o-11", "w": "desporto", "art": "o", "u": "11", "en": "sport", "ru": "спорт", "pos": "noun", "s": "O meu [[desporto]] preferido é o ténis.", "a": ["desporto"], "sen": "My favourite sport is tennis.", "sru": "Мой любимый вид спорта — теннис."}, {"id": "discoteca-a-11", "w": "discoteca", "art": "a", "u": "11", "en": "nightclub", "ru": "дискотека, ночной клуб", "pos": "noun", "s": "Os jovens vão à [[discoteca]] ao sábado.", "a": ["discoteca"], "sen": "Young people go to the club on Saturdays.", "sru": "Молодёжь ходит на дискотеку по субботам."}, {"id": "estrangeiro-o-11", "w": "estrangeiro", "art": "o", "u": "11", "en": "abroad", "ru": "заграница", "pos": "noun", "s": "Este ano passo as férias no [[estrangeiro]].", "a": ["estrangeiro"], "sen": "This year I'm spending my holidays abroad.", "sru": "В этом году я провожу отпуск за границей."}, {"id": "gato-o-11", "w": "gato", "art": "o", "u": "11", "en": "cat", "ru": "кот, кошка", "pos": "noun", "s": "O meu [[gato]] dorme no sofá.", "a": ["gato"], "sen": "My cat sleeps on the sofa.", "sru": "Мой кот спит на диване."}, {"id": "ginasio-o-11", "w": "ginásio", "art": "o", "u": "11", "en": "gym", "ru": "спортзал", "pos": "noun", "s": "Vou ao [[ginásio]] duas vezes por semana.", "a": ["ginásio"], "sen": "I go to the gym twice a week.", "sru": "Я хожу в спортзал два раза в неделю."}, {"id": "jogo-o-11", "w": "jogo", "art": "o", "u": "11", "en": "game, match", "ru": "игра, матч", "pos": "noun", "s": "Hoje há um [[jogo]] do Benfica.", "a": ["jogo"], "sen": "There's a Benfica match today.", "sru": "Сегодня матч «Бенфики»."}, {"id": "musica-a-11", "w": "música", "art": "a", "u": "11", "en": "music", "ru": "музыка", "pos": "noun", "s": "Gosto de ouvir [[música]] clássica.", "a": ["música"], "sen": "I like listening to classical music.", "sru": "Я люблю слушать классическую музыку."}, {"id": "natureza-a-11", "w": "natureza", "art": "a", "u": "11", "en": "nature", "ru": "природа", "pos": "noun", "s": "Gosto de passear na [[natureza]].", "a": ["natureza"], "sen": "I like walking in nature.", "sru": "Я люблю гулять на природе."}, {"id": "praia-a-11", "w": "praia", "art": "a", "u": "11", "en": "beach", "ru": "пляж", "pos": "noun", "s": "No verão vamos muito à [[praia]].", "a": ["praia"], "sen": "In summer we go to the beach a lot.", "sru": "Летом мы часто ходим на пляж."}, {"id": "revista-a-11", "w": "revista", "art": "a", "u": "11", "en": "magazine", "ru": "журнал", "pos": "noun", "s": "Leio uma [[revista]] no comboio.", "a": ["revista"], "sen": "I read a magazine on the train.", "sru": "Я читаю журнал в поезде."}, {"id": "tenis-o-11", "w": "ténis", "art": "o", "u": "11", "en": "tennis", "ru": "теннис", "pos": "noun", "s": "Jogas [[ténis]] ao fim de semana?", "a": ["ténis"], "sen": "Do you play tennis at the weekend?", "sru": "Ты играешь в теннис по выходным?"}, {"id": "preferido-11", "w": "preferido", "art": "", "u": "11", "en": "favourite", "ru": "любимый", "pos": "adjective", "s": "Qual é o teu filme [[preferido]]?", "a": ["preferido"], "sen": "What's your favourite film?", "sru": "Какой твой любимый фильм?"}, {"id": "nem-11", "w": "nem", "art": "", "u": "11", "en": "nor, not even", "ru": "ни", "pos": "other", "s": "Não gosto de café [[nem]] de chá.", "a": ["nem"], "sen": "I like neither coffee nor tea.", "sru": "Я не люблю ни кофе, ни чай."}, {"id": "almocar-12", "w": "almoçar", "art": "", "u": "12", "en": "to have lunch", "ru": "обедать", "pos": "verb", "s": "Normalmente [[almoço]] ao meio-dia.", "a": ["almoço"], "sen": "I usually have lunch at noon.", "sru": "Обычно я обедаю в полдень."}, {"id": "andar-de-12", "w": "andar de", "art": "", "u": "12", "en": "to ride, to go by", "ru": "ездить на", "pos": "verb", "s": "O Pedro [[anda]] de bicicleta todos os dias.", "a": ["anda"], "sen": "Pedro rides his bike every day.", "sru": "Педру катается на велосипеде каждый день."}, {"id": "apanhar-12", "w": "apanhar", "art": "", "u": "12", "en": "to catch", "ru": "ловить, садиться на (транспорт)", "pos": "verb", "s": "Gosto de [[apanhar]] sol na praia.", "a": ["apanhar"], "sen": "I like sunbathing on the beach.", "sru": "Я люблю загорать на пляже."}, {"id": "estacionar-12", "w": "estacionar", "art": "", "u": "12", "en": "to park", "ru": "парковаться", "pos": "verb", "s": "Em Lisboa é difícil [[estacionar]] o carro.", "a": ["estacionar"], "sen": "In Lisbon it's hard to park the car.", "sru": "В Лиссабоне трудно припарковать машину."}, {"id": "jantar-12", "w": "jantar", "art": "", "u": "12", "en": "to have dinner", "ru": "ужинать", "pos": "verb", "s": "Os portugueses [[jantam]] às oito ou nove horas.", "a": ["jantam"], "sen": "Portuguese people have dinner at eight or nine.", "sru": "Португальцы ужинают в восемь или девять."}, {"id": "pagar-12", "w": "pagar", "art": "", "u": "12", "en": "to pay", "ru": "платить", "pos": "verb", "s": "Posso [[pagar]] com cartão?", "a": ["pagar"], "sen": "Can I pay by card?", "sru": "Можно заплатить картой?"}, {"id": "procurar-12", "w": "procurar", "art": "", "u": "12", "en": "to look for", "ru": "искать", "pos": "verb", "s": "O Daniel [[procura]] amigos portugueses.", "a": ["procura"], "sen": "Daniel is looking for Portuguese friends.", "sru": "Даниэль ищет друзей-португальцев."}, {"id": "ser-bom-em-12", "w": "ser bom em", "art": "", "u": "12", "en": "to be good at", "ru": "хорошо разбираться в", "pos": "phrase", "s": "Ele é muito [[bom em]] matemática.", "a": ["bom em"], "sen": "He's very good at maths.", "sru": "Он хорошо разбирается в математике."}, {"id": "ter-interesse-em-12", "w": "ter interesse em", "art": "", "u": "12", "en": "to be interested in", "ru": "интересоваться", "pos": "phrase", "s": "Tenho [[interesse em]] arte e música.", "a": ["interesse em"], "sen": "I'm interested in art and music.", "sru": "Я интересуюсь искусством и музыкой."}, {"id": "tomar-12", "w": "tomar", "art": "", "u": "12", "en": "to take, to have (a drink)", "ru": "пить, принимать", "pos": "verb", "s": "Eu [[tomo]] café todas as manhãs.", "a": ["tomo"], "sen": "I have coffee every morning.", "sru": "Я пью кофе каждое утро."}, {"id": "artista-oa-12", "w": "artista", "art": "o/a", "u": "12", "en": "artist", "ru": "артист, художник", "pos": "noun", "s": "Quem é o teu [[artista]] preferido?", "a": ["artista"], "sen": "Who's your favourite artist?", "sru": "Кто твой любимый исполнитель?"}, {"id": "banho-o-12", "w": "banho", "art": "o", "u": "12", "en": "bath, swim", "ru": "ванна, купание", "pos": "noun", "s": "No verão tomo [[banho]] no mar.", "a": ["banho"], "sen": "In summer I swim in the sea.", "sru": "Летом я купаюсь в море."}, {"id": "bicicleta-a-12", "w": "bicicleta", "art": "a", "u": "12", "en": "bicycle", "ru": "велосипед", "pos": "noun", "s": "Vou para o trabalho de [[bicicleta]].", "a": ["bicicleta"], "sen": "I go to work by bike.", "sru": "Я езжу на работу на велосипеде."}, {"id": "mar-o-12", "w": "mar", "art": "o", "u": "12", "en": "sea", "ru": "море", "pos": "noun", "s": "A água do [[mar]] está fria.", "a": ["mar"], "sen": "The sea water is cold.", "sru": "Вода в море холодная."}, {"id": "parque-de-estacionamento-o-12", "w": "parque de estacionamento", "art": "o", "u": "12", "en": "car park", "ru": "парковка", "pos": "noun", "s": "O [[parque de estacionamento]] está cheio.", "a": ["parque de estacionamento"], "sen": "The car park is full.", "sru": "Парковка заполнена."}, {"id": "passeio-o-12", "w": "passeio", "art": "o", "u": "12", "en": "pavement; walk", "ru": "тротуар; прогулка", "pos": "noun", "s": "Não pode estacionar o carro no [[passeio]].", "a": ["passeio"], "sen": "You can't park the car on the pavement.", "sru": "Нельзя парковать машину на тротуаре."}, {"id": "sol-o-12", "w": "sol", "art": "o", "u": "12", "en": "sun", "ru": "солнце", "pos": "noun", "s": "Hoje está muito [[sol]].", "a": ["sol"], "sen": "It's very sunny today.", "sru": "Сегодня очень солнечно."}, {"id": "diferente-12", "w": "diferente", "art": "", "u": "12", "en": "different", "ru": "другой, отличающийся", "pos": "adjective", "s": "A comida aqui é muito [[diferente]].", "a": ["diferente"], "sen": "The food here is very different.", "sru": "Еда здесь совсем другая."}, {"id": "irlandes-12", "w": "irlandês", "art": "", "u": "12", "en": "Irish", "ru": "ирландский", "pos": "adjective", "s": "O Daniel é [[irlandês]], é de Dublin.", "a": ["irlandês"], "sen": "Daniel is Irish, he's from Dublin.", "sru": "Даниэль — ирландец, он из Дублина."}, {"id": "popular-12", "w": "popular", "art": "", "u": "12", "en": "popular", "ru": "популярный", "pos": "adjective", "s": "O futebol é muito [[popular]] em Portugal.", "a": ["popular"], "sen": "Football is very popular in Portugal.", "sru": "Футбол очень популярен в Португалии."}, {"id": "tipico-12", "w": "típico", "art": "", "u": "12", "en": "typical", "ru": "типичный", "pos": "adjective", "s": "O bacalhau é um prato [[típico]] português.", "a": ["típico"], "sen": "Bacalhau is a typical Portuguese dish.", "sru": "Треска — типичное португальское блюдо."}, {"id": "todos-12", "w": "todos", "art": "", "u": "12", "en": "all, everybody", "ru": "все", "pos": "other", "s": "[[Todos]] os meus amigos gostam de café.", "a": ["Todos", "todos"], "sen": "All my friends like coffee.", "sru": "Все мои друзья любят кофе."}, {"id": "entre-12", "w": "entre", "art": "", "u": "12", "en": "between", "ru": "между", "pos": "other", "s": "O café fica [[entre]] o banco e a farmácia.", "a": ["entre"], "sen": "The café is between the bank and the pharmacy.", "sru": "Кафе находится между банком и аптекой."}, {"id": "assim-12", "w": "assim", "art": "", "u": "12", "en": "like this, so", "ru": "так, таким образом", "pos": "other", "s": "Os portugueses são [[assim]]: adoram café.", "a": ["assim"], "sen": "Portuguese people are like that: they love coffee.", "sru": "Португальцы такие: обожают кофе."}, {"id": "ca-12", "w": "cá", "art": "", "u": "12", "en": "here (this place / country)", "ru": "здесь (в этой стране)", "pos": "other", "s": "[[Cá]] em Portugal as pessoas jantam tarde.", "a": ["Cá", "cá"], "sen": "Here in Portugal people have dinner late.", "sru": "Здесь, в Португалии, люди ужинают поздно."}, {"id": "la-12", "w": "lá", "art": "", "u": "12", "en": "there (that place / country)", "ru": "там (в той стране)", "pos": "other", "s": "O meu irmão mora na Alemanha. [[Lá]] está frio.", "a": ["Lá", "lá"], "sen": "My brother lives in Germany. It's cold there.", "sru": "Мой брат живёт в Германии. Там холодно."}, {"id": "pois-nao-12", "w": "pois não?", "art": "", "u": "12", "en": "isn't it? / do you? (after a negative)", "ru": "не так ли? (после отрицания)", "pos": "phrase", "s": "Não gostas de peixe, [[pois não]]?", "a": ["pois não"], "sen": "You don't like fish, do you?", "sru": "Ты ведь не любишь рыбу?"}, {"id": "um-abraco-12", "w": "Um abraço", "art": "", "u": "12", "en": "Best wishes (end of an e-mail)", "ru": "Обнимаю (в конце письма)", "pos": "phrase", "s": "Escreve em breve. [[Um abraço]], Daniel.", "a": ["Um abraço", "um abraço"], "sen": "Write soon. Best wishes, Daniel.", "sru": "Пиши скорее. Обнимаю, Даниэль."}, {"id": "bica-a-p3", "w": "bica", "art": "a", "u": "P3", "en": "espresso", "ru": "эспрессо", "pos": "noun", "s": "Uma [[bica]] cheia, faz favor.", "a": ["bica"], "sen": "A long espresso, please.", "sru": "Большой эспрессо, пожалуйста."}, {"id": "centimo-o-p3", "w": "cêntimo", "art": "o", "u": "P3", "en": "cent", "ru": "цент", "pos": "noun", "s": "São três euros e vinte [[cêntimos]].", "a": ["cêntimos"], "sen": "That's three euros twenty.", "sru": "Три евро двадцать центов."}, {"id": "conta-a-p3", "w": "conta", "art": "a", "u": "P3", "en": "bill", "ru": "счёт", "pos": "noun", "s": "A [[conta]], faz favor.", "a": ["conta"], "sen": "The bill, please.", "sru": "Счёт, пожалуйста."}, {"id": "croissant-o-p3", "w": "croissant", "art": "o", "u": "P3", "en": "croissant", "ru": "круассан", "pos": "noun", "s": "Um [[croissant]] simples e um café.", "a": ["croissant"], "sen": "A plain croissant and a coffee.", "sru": "Простой круассан и кофе."}, {"id": "euro-o-p3", "w": "euro", "art": "o", "u": "P3", "en": "euro", "ru": "евро", "pos": "noun", "s": "O pastel de nata custa um [[euro]].", "a": ["euro"], "sen": "The custard tart costs one euro.", "sru": "Паштел-де-ната стоит один евро."}, {"id": "gelo-o-p3", "w": "gelo", "art": "o", "u": "P3", "en": "ice", "ru": "лёд", "pos": "noun", "s": "Uma água com [[gelo]], faz favor.", "a": ["gelo"], "sen": "A water with ice, please.", "sru": "Воду со льдом, пожалуйста."}, {"id": "leite-o-p3", "w": "leite", "art": "o", "u": "P3", "en": "milk", "ru": "молоко", "pos": "noun", "s": "Bebo café com [[leite]].", "a": ["leite"], "sen": "I drink coffee with milk.", "sru": "Я пью кофе с молоком."}, {"id": "meia-de-leite-a-p3", "w": "meia de leite", "art": "a", "u": "P3", "en": "white coffee", "ru": "кофе с молоком", "pos": "noun", "s": "Uma [[meia de leite]] e uma torrada.", "a": ["meia de leite"], "sen": "A white coffee and some toast.", "sru": "Кофе с молоком и тост."}, {"id": "pastelaria-a-p3", "w": "pastelaria", "art": "a", "u": "P3", "en": "café, pastry shop", "ru": "кондитерская, кафе", "pos": "noun", "s": "Tomo o pequeno-almoço na [[pastelaria]].", "a": ["pastelaria"], "sen": "I have breakfast at the café.", "sru": "Я завтракаю в кондитерской."}, {"id": "pastel-de-nata-o-p3", "w": "pastel de nata", "art": "o", "u": "P3", "en": "custard tart", "ru": "паштел-де-ната (пирожное)", "pos": "noun", "s": "O [[pastel de nata]] é um doce português.", "a": ["pastel de nata"], "sen": "The custard tart is a Portuguese sweet.", "sru": "Паштел-де-ната — португальская сладость."}, {"id": "tosta-mista-a-p3", "w": "tosta mista", "art": "a", "u": "P3", "en": "ham and cheese toastie", "ru": "горячий бутерброд с ветчиной и сыром", "pos": "noun", "s": "Uma [[tosta mista]], faz favor.", "a": ["tosta mista"], "sen": "A ham and cheese toastie, please.", "sru": "Горячий бутерброд с ветчиной и сыром, пожалуйста."}, {"id": "fresco-p3", "w": "fresco", "art": "", "u": "P3", "en": "cold, fresh", "ru": "холодный, свежий", "pos": "adjective", "s": "Uma água [[fresca]], faz favor.", "a": ["fresca"], "sen": "A cold water, please.", "sru": "Холодную воду, пожалуйста."}, {"id": "junto-p3", "w": "junto", "art": "", "u": "P3", "en": "together", "ru": "вместе, общий", "pos": "adjective", "s": "A conta é [[junta]] ou separada?", "a": ["junta"], "sen": "One bill or separate?", "sru": "Счёт общий или раздельный?"}, {"id": "natural-p3", "w": "natural", "art": "", "u": "P3", "en": "room temperature; natural", "ru": "комнатной температуры", "pos": "adjective", "s": "Quer água fresca ou [[natural]]?", "a": ["natural"], "sen": "Do you want cold or room-temperature water?", "sru": "Вам холодную воду или комнатной температуры?"}, {"id": "separado-p3", "w": "separado", "art": "", "u": "P3", "en": "separate", "ru": "раздельный", "pos": "adjective", "s": "Queremos a conta [[separada]], faz favor.", "a": ["separada"], "sen": "Separate bills, please.", "sru": "Раздельный счёт, пожалуйста."}, {"id": "para-levar-p3", "w": "para levar", "art": "", "u": "P3", "en": "to take away", "ru": "с собой", "pos": "phrase", "s": "É para comer aqui ou [[para levar]]?", "a": ["para levar"], "sen": "To eat in or to take away?", "sru": "Здесь или с собой?"}, {"id": "diga-faz-favor-p3", "w": "Diga, faz favor!", "art": "", "u": "P3", "en": "What can I get you?", "ru": "Слушаю вас!", "pos": "phrase", "s": "— [[Diga]], faz favor. — Uma bica.", "a": ["Diga", "diga"], "sen": "— What can I get you? — An espresso.", "sru": "— Слушаю вас. — Эспрессо."}, {"id": "e-mais-p3", "w": "E mais?", "art": "", "u": "P3", "en": "Anything else?", "ru": "Что-нибудь ещё?", "pos": "phrase", "s": "— Uma tosta. — E [[mais]]? — É só, obrigado.", "a": ["mais"], "sen": "— A toastie. — Anything else? — That's all, thanks.", "sru": "— Тост. — Что-нибудь ещё? — Это всё, спасибо."}, {"id": "nao-faz-mal-p3", "w": "Não faz mal.", "art": "", "u": "P3", "en": "No problem.", "ru": "Ничего страшного.", "pos": "phrase", "s": "— Só tenho uma nota de 20. — Não faz [[mal]].", "a": ["mal"], "sen": "— I only have a 20 note. — No problem.", "sru": "— У меня только купюра в 20. — Ничего страшного."}, {"id": "quanto-e-p3", "w": "Quanto é?", "art": "", "u": "P3", "en": "How much is it?", "ru": "Сколько с меня?", "pos": "phrase", "s": "— [[Quanto]] é? — São dois euros.", "a": ["Quanto", "quanto"], "sen": "— How much is it? — Two euros.", "sru": "— Сколько с меня? — Два евро."}];

// ---------- Russian version (study language = Русский). Pilot: Unit 11. ----------
const RU2 = {
  "u11": { sub: "Свободное время, глагол ir, a + o = ao" },
  "u11.gostos": { title: "Свободное время: adoro, gosto, detesto", sub: "Упражнения A–C, H · Gramática A",
    hint: "adorar, detestar, jogar, passar: правильные глаголы на -ar (-o, -as, -a, -amos, -am). gostar DE, adorar / detestar без de.",
    words: ["Я обожаю ходить на пляж.", "Терпеть не могу смотреть телевизор.", "играть в теннис", "проводить отпуск за границей", "завести собаку", "моя любимая еда", "ходить за покупками"],
    explain: `
      <p>Четыре выражения от «обожаю» до «терпеть не могу». Все правильные, на -ar:</p>
      <ul>
        <li><span class="pt">Adoro ir à praia.</span> Обожаю ходить на пляж.</li>
        <li><span class="pt">Gosto de ler.</span> Люблю читать. После <b>gostar</b> всегда <b>de</b>.</li>
        <li><span class="pt">Não gosto de futebol.</span> Не люблю футбол.</li>
        <li><span class="pt">Detesto ver televisão.</span> Терпеть не могу смотреть телевизор.</li>
      </ul>
      <div class="hook"><div class="eyebrow">de только с gostar</div>
        <span class="pt">Gosto <b>de</b> cães</span>, но <span class="pt">Adoro cães. Detesto cães.</span> После adorar и detestar <b>de</b> не нужно.
      </div>
      <p>Фразы про свободное время:</p>
      <ul>
        <li><span class="pt">ir à praia / ao cinema / ao ginásio / às compras</span> на пляж / в кино / в спортзал / за покупками</li>
        <li><span class="pt">jogar ténis</span> играть в теннис · <span class="pt">ter um cão / um gato</span> держать собаку / кошку</li>
        <li><span class="pt">passar férias no estrangeiro</span> проводить отпуск за границей · <span class="pt">passar as férias em casa</span> дома</li>
      </ul>
      <p><span class="pt">O meu dia preferido é o sábado.</span> Мой любимый день — суббота. <span class="pt">preferido</span> согласуется: <span class="pt">a minha comida preferida</span>.</p>
      <p><span class="pt">nem … nem</span> = ни … ни: <span class="pt">Não gosto nem de gatos nem de cães.</span></p>` },
  "u11.ir": { title: "Глагол ir: vou, vais, vai", sub: "Упражнение C · Gramática B",
    hint: "ir: vou, vais, vai, vamos, vão.",
    words: ["Я иду в кино.", "Ты идёшь на пляж?", "Мы ходим в театр.", "Они идут за покупками."],
    explain: `
      <p><b>ir</b> = идти, ехать. Неправильный глагол, учим наизусть:</p>
      ${cj2(["vou", "vais", "vai", "vamos", "vão"], ["иду", "идёшь", "идёт", "идём", "идут"], true)}
      <ul>
        <li><span class="pt">Vou ao cinema com o Diogo.</span> Я иду в кино с Диогу.</li>
        <li><span class="pt">Quem vai ao ginásio?</span> Кто идёт в спортзал?</li>
        <li><span class="pt">Vamos muito ao teatro.</span> Мы часто ходим в театр.</li>
        <li><span class="pt">Eles não vão às compras.</span> Они не идут за покупками.</li>
      </ul>
      <div class="hook"><div class="eyebrow">Не перепутать</div>
        <span class="pt">vai</span> (он идёт) ≠ <span class="pt">vais</span> (ты идёшь) ≠ <span class="pt">vão</span> (они идут). Сначала смотрим на лицо: <span class="pt">tu</span> → -s, <span class="pt">eles</span> → -ão.
      </div>` },
  "u11.ao": { title: "a + o = ao: Vou à praia", sub: "Gramática C",
    hint: "a + o = ao, a + a = à, a + os = aos, a + as = às. a + um / uma: без изменений.",
    words: ["Я хожу в спортзал.", "Пойдём на пляж.", "Я иду за покупками.", "Мы идём в ресторан.", "иногда", "вечером, ночью"],
    explain: `
      <p>После <b>ir</b> предлог <b>a</b> показывает направление (куда). Он сливается с артиклем <b>o / a / os / as</b>:</p>
      ${list2(["a + o = <b>ao</b>: <span class=\"pt\">Vou ao cinema.</span>", "a + a = <b>à</b>: <span class=\"pt\">Vou à praia.</span>", "a + os = <b>aos</b>: <span class=\"pt\">Vou aos restaurantes.</span>", "a + as = <b>às</b>: <span class=\"pt\">Vou às compras.</span>"])}
      <p>Шаг 1: место — <b>o</b> или <b>a</b>? (o cinema, a praia). Шаг 2: одно или много? Шаг 3: приклеиваем <b>a</b>.</p>
      <div class="hook"><div class="eyebrow">Ловушка: с um / uma не сливается</div>
        <span class="pt">Vamos <b>a um</b> restaurante.</span> <span class="pt">O Pedro vai <b>a uma</b> discoteca.</span><br>
        Сравните с <b>em</b>: <span class="pt">num</span>, <span class="pt">numa</span> сливаются. <b>a</b> — никогда.
      </div>
      <p><b>a</b> встречается и в выражениях времени: <span class="pt">à noite</span> (вечером), <span class="pt">às vezes</span> (иногда).</p>
      <p><span class="pt">Vou a casa.</span> У casa нет артикля, поэтому просто <b>a</b>.</p>` },
};
LESSONS2.forEach(l => { if (RU2[l.id]) l.ru = RU2[l.id]; l.chunks.forEach(c => { const r = RU2[l.id + "." + c.id]; if (r) c.ru = r; }); });
