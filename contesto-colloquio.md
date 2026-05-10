# Briefing — Secondo colloquio CAEmate (Bolzano)

> **Scopo di questo documento**
> Sintesi autosufficiente per essere usata in un altro progetto/conversazione.
> Contiene contesto, decisioni prese, piano logistico e piano di preparazione tecnica.
> Chi legge non ha accesso alle conversazioni precedenti — qui c'è tutto quello che serve.

---

## 1. Contesto del candidato

**Michele Scarpa** — Senior Software Engineer & Solution Builder, Padova.
- 10+ anni esperienza fullstack (React, Angular, Vue, Svelte, Java/Spring, Node.js).
- Forte componente GIS (OpenLayers, GeoServer, PostGIS — 5M+ record gestiti per PA).
- AWS Developer Associate (Dic 2022). Esperienza recente con AI/agentic workflows (Claude Code, Cursor, n8n) e performance testing (k6).
- Co-founder community **BacaroTech** (YouTube, LinkedIn, IG, TikTok), speaker GDG/PyData.
- **Situazione personale rilevante**: licenziato il 10 aprile 2026 da una startup AI/SaaS dopo periodo di prova (gennaio–aprile 2026). In precedenza Almaviva Digitaltec (set 2022 – gen 2026) come Fullstack Developer.
- **Strategia narrativa con CAEmate**: NON menziona spontaneamente il licenziamento. Se chiedono del gap usa la formula "la startup ha finito i fondi" — già usata coerentemente nel primo colloquio.

---

## 2. L'azienda: CAEmate S.r.l.

- **Sede**: Via Alessandria 15, Bolzano (BZ), all'interno del NOI TechPark.
- **Forma giuridica**: S.r.l. — P.IVA IT02957860212. Iscritta dal 23/05/2017.
- **Dimensione**: 8 dipendenti formali (dato 2026 da visura), team reale dichiarato ~25–30 persone.
- **Fatturato 2024**: € 487.531. Utile 2024: € −589.791. Capitale sociale: € 1.363,63.
  *Nota interpretativa: tipico profilo scale-up/startup tech in fase di investimento, con perdita operativa e ricavi in crescita. Non è un campanello d'allarme di per sé, ma è un dato da tenere a mente per la trattativa contrattuale.*
- **Prodotto**: **WeStatiX SHM** — piattaforma cloud per Structural Health Monitoring e Digital Twin di infrastrutture (ponti, viadotti, tunnel, versanti, edifici, torri eoliche).
- **Modello di business**: passaggio da consulenza a prodotto. Clienti tipici: ingegneri civili, studi tecnici, gestori di infrastrutture (es. Autostrade, clienti austriaci e tedeschi).
- **Cosa fanno tecnicamente**: ricevono dati da sensori (forniti da terzi — non installano sensori), li combinano con modelli strutturali tramite due pipeline (data-driven + ML), e producono un indice sintetico di "salute strutturale" (es. 0.92) che il cliente usa per manutenzione predittiva.
- **Stack confermato dal primo colloquio**: usano **Svelte tantissimo**, Three.js per le visualizzazioni 3D, Node.js, AWS, Docker, Kubernetes. Hanno data scientist e ML engineer interni.
- **Cultura dichiarata**: gerarchie piatte, cultura del feedback costruttivo, KPI-based incentives, on-site approach.

---

## 3. La posizione

- **Ruolo**: Senior Frontend Developer (JavaScript) — possibile overlap con il profilo "3D Visualization Frontend Developer".
- **Range salariale**: 45k–70k €/anno (Senior); 35k–60k €/anno (3D Viz).
- **Modalità**: full-time, on-site a Bolzano (con flessibilità da negoziare in fase di inserimento).
- **Requisiti chiave (dalla JD)**: JavaScript expert, React/Svelte/Vue, TDD/BDD, REST API, Agile, problem-solving, comunicazione con stakeholder non tecnici, inglese buono scritto e parlato.

---

## 4. Stato del processo di selezione

| Step | Data | Esito |
|---|---|---|
| 1° colloquio conoscitivo (Giovanni — sistemista, finto HR) | 29 apr 2026 | Passato |
| 1° colloquio tecnico con Matteo (CTO) + tour ufficio | 29 apr 2026 | Passato |
| 1° colloquio tecnico (1h, in italiano, strumenti AI ammessi) | inizio mag 2026 | **Passato** ✅ |
| **2° colloquio tecnico — assignment ~2h** | **martedì 12 maggio 2026, ore 10:00** | **Da fare** |

**Email ricevuta da Demetrio Montalto (07/05/2026)**:
> "After internal discussion, I am happy to inform you that the Team decided to proceed further with your application. […] we would like to invite you to a second technical interview, where we can evaluate your skills in more detail."

**Briefing operativo del recruiter**:
> "This stage usually lasts about 2 hours and is more focused on independent execution. You will be asked to work through a structured assignment while a team member remains available to support the process and observe how you organize your work. […] The goal is to understand your autonomy, structure, and quality of execution."

---

## 5. Decisione logistica presa

**Data scelta**: martedì 12 maggio 2026, ore 10:00, **in presenza a Bolzano**.

**Piano viaggio**:
- **Sabato 9 maggio**: Michele e compagna salgono a Bolzano.
- **Sabato–domenica 9–10**: vibe-check città + esplorazione rilassata.
- **Lunedì 11**: ricognizione pratica (NOI TechPark, quartieri target per affitto), prep tecnica leggera, riposo serale.
- **Martedì 12, h 10:00**: colloquio tecnico (~2h).
- **Martedì pomeriggio + mercoledì 13**: scouting relocation con la compagna (quartieri, agenzie, vita quotidiana).
- **Mercoledì 13 sera**: rientro Padova.

**Razionale**: "via il dente, via il dolore" + sfruttare la presenza in città per scouting relocation a due — la compagna deve conoscere Bolzano perché sarà lei a prendere casa in affitto.

**Punti deboli del piano (da gestire)**:
1. **Bolzano nel weekend è in modalità turistica**: scouting pratico va fatto martedì pomeriggio + mercoledì (giorni feriali). Sabato e domenica = vibe e decompressione, non scouting reale.
2. **Lunedì mattina dopo due giorni di "coppia in città nuova"**: rischio di arrivare al colloquio non al massimo della freschezza. Mitigazione: domenica sera Michele si stacca presto, niente alcol, a letto alle 22:00. Lunedì pomeriggio = solo prep e riposo.
3. **Framing "via il dente"**: il colloquio non è un dente da estrarre, è l'ultimo step per un ruolo che interessa davvero. Evitare l'atteggiamento "finiamolo presto" che porta a sotto-investire in preparazione.
4. **Risultato non immediato**: il debrief interno dell'azienda richiede tipicamente 3–7 giorni. Il "via il dolore" non significa "esco e so subito", significa "esco e aspetto in compagnia".

---

## 6. Cosa aspettarsi dall'assignment (ipotesi)

**Formato probabile**: take-home compresso e osservato. Specifica scritta, lavoro autonomo, un team member presente per supporto e osservazione. Strumenti AI ammessi (al primo tecnico è stato esplicito: "vogliamo vedere il ragionamento").

**Cosa valutano davvero**:
1. Come Michele legge e scompone il problema prima di scrivere codice.
2. Come struttura il lavoro (cartelle, naming, separation of concerns).
3. Come usa gli strumenti AI — chi li usa bene è veloce, chi li usa male debugga codice generato che non capisce.
4. Cosa decide di **non** fare in 2 ore — i trade-off espliciti.
5. Come comunica mentre lavora (verbalizzare scelte, fare domande sensate). **In inglese.**

**Tre ipotesi di contenuto, in ordine di probabilità**:

### Ipotesi A — Mini-feature SHM-style con Three.js (probabilità alta)
Specifica tipo: "ricevi questi dati di sensori (mock o WebSocket simulato), visualizzali su una struttura 3D semplice, evidenzia gli stati di allarme, mostra un pannello laterale con il valore aggregato (lo 'score 0.92')". Replica diretta del loro core product.

### Ipotesi B — Componente complesso in Svelte/React con dati real-time (probabilità alta)
Dashboard che consuma un endpoint (REST o WebSocket), gestisce loading/error/empty states, filtra/ordina/cerca, magari con grafico (Chart.js/Recharts). Niente 3D ma molto vicino al lavoro frontend quotidiano.

### Ipotesi C — Refactoring / debug di codice esistente (probabilità media)
Repo con anti-pattern noti (Svelte 5 reattività, XSS, memory leak, type assertion deboli) da diagnosticare e correggere. Coerente con il materiale di studio già preparato (`doc_copia_threejs.pdf`, `doc_copia_frontend.pdf`).

**Scommessa principale**: Ipotesi A o B, leggera preferenza per A dato il dominio.

---

## 7. Piano di preparazione (gio 8 → mar 12 mattina)

### Giovedì 8 – Venerdì 9 (a Padova)
- Ripasso inglese tecnico ad alta voce sugli esercizi LeetCode 30-days già fatti (memoize, addTwoPromises, compose, reduce — Michele li conosce).
- Sposta impegni BacaroTech/freelance per liberare il calendario lun-mer.
- Predisponi il portatile (MacBook Pro): Claude installato, Gemini accessibile, VS Code pulito, Node aggiornato.

### Sabato 9 mattina (prima di partire o appena arrivato a Bolzano) — 2 ore
**Setup template tecnico pronto** (uno per stack):
- SvelteKit + Vite + TypeScript + Tailwind + Three.js + struttura cartelle pulita (`/lib/components`, `/lib/stores`, `/routes`) + prettier + eslint + README vuoto.
- Stesso template in React + Vite per sicurezza.
- Committato su GitHub. Quando martedì arriva la specifica, ha già tolto 30 minuti di setup.

### Sabato pomeriggio – Domenica (Bolzano, modalità coppia + caffè con cuffie)
- 2 ore in solitudine in un caffè per costruire il "progettino in mente" come se fosse l'assignment.
- Mock di sensori che cambiano valore, una visualizzazione, un pannello.
- **Non per finirlo — per abituarsi al ritmo**: 15 min analisi/domande → 10 min scaffolding → 60 min codice → 15 min refactor/cleanup → 20 min buffer.

### Lunedì 11 (Bolzano)
- Mattina: ricognizione fisica al NOI TechPark (sapere dove si entra, quanto ci vuole a piedi/auto dall'alloggio).
- Pomeriggio: 1–2 ore di ripasso leggero, niente cose nuove.
- Sera: cena leggera, no alcol, a letto presto.

### Martedì 12 mattina
- Sveglia con margine (almeno 2 ore prima del colloquio).
- Colazione tranquilla. 30 minuti di "warm-up" mentale: leggere ad alta voce in inglese le frasi chiave (vedi sezione 8).
- Arrivo al NOI TechPark con 20–30 minuti di anticipo.

---

## 8. Inglese tecnico — punto critico

Michele al primo colloquio ha auto-osservato: *"devo migliorare l'ascolto porca troia"*. L'ambiente CAEmate è in inglese (ufficio con colleghi indiani, contesto internazionale). Sotto stress, in inglese, con qualcuno che osserva — la preparazione linguistica conta più di quella tecnica.

**Frasi-ancora da ripetere ad alta voce nei giorni di prep**:
- "Before I start coding, let me make sure I understand the requirements."
- "I'm making this trade-off because…"
- "I'd normally do X, but given the time constraint I'll go with Y."
- "Can I clarify one thing about the data shape?"
- "Let me think out loud for a moment."
- "Sorry, can you rephrase that?"
- "Just to make sure I understood: you want X, correct?"

**Strategia anti-blocco**: se non capisce una richiesta, **non annuire**. Riformulare quello che ha capito. È un segnale Senior — i Junior fingono, i Senior verificano.

---

## 9. Uso strategico di Claude/Gemini durante l'assignment

**Regola d'oro**: l'AI scrive il codice, Michele scrive l'architettura e prende le decisioni.

- **Non** chiedere "fammi una dashboard".
- **Sì** chiedere: "dato che ho X dati e voglio mostrarli con il vincolo Y, qual è il trade-off tra approccio A e B?".
- **Verbalizzare in inglese** all'osservatore cosa sta chiedendo all'AI e perché. Questo è esattamente quello che vogliono vedere.
- Mai copia-incollare codice generato senza leggerlo. Se lo legge ad alta voce e spiega cosa fa, dimostra padronanza.

---

## 10. Match tecnico Michele ↔ CAEmate (per riferimento rapido)

| Requisito CAEmate | Esperienza Michele |
|---|---|
| JavaScript expert | 10+ anni, Digital Signage in JS puro su hardware embedded |
| Three.js / 3D viz | Blog post tecnico, playground hand-runner (WebGL/camera) sul portfolio |
| React / Svelte / Vue | React (Almaviva), Svelte (portfolio + talk GDG), Vue (Ennova) |
| GIS & Maps | Web GIS Portal con OpenLayers + GeoServer per 5M+ punti, PostGIS |
| AWS / Docker / Kubernetes | AWS Developer Associate, Kubernetes con Helm in produzione |
| Node.js | Più contesti, incluso startup 2026 |
| TDD / Agile | AI Engine sviluppato in solitaria con 100% test coverage TDD |
| English | B2 dichiarato, da rinforzare in ascolto |

---

## 11. Portfolio da mostrare se serve

- **Home portfolio**: https://michele-scarpa.vercel.app/it
- **Progetti**: https://michele-scarpa.vercel.app/it/project (AI Engine, GIS Big Data, Digital Signage)
- **Playground hand-runner** (controller con webcam): https://michele-scarpa.vercel.app/it/playground/hand-runner — differenziatore visivo forte per il ruolo Three.js
- Il sito stesso è SvelteKit + SSG + Vercel — vale come progetto in sé.

---

## 12. Domande da fare al CTO/Team alla fine del colloquio

1. Come avviene la sincronizzazione tra dati dei sensori IoT e i modelli 3D in tempo reale?
2. Utilizzate modelli BIM dentro le scene Three.js?
3. Come è strutturato il ciclo di feedback tra ingegneri civili e team software?
4. Qual è la stack attuale del frontend — già su Svelte o state migrando?
5. Come misurate le performance delle visualizzazioni 3D su browser — avete benchmark interni?
6. TDD/BDD: lo praticate davvero o è aspirazionale?
7. Avete un design system o componenti SHM riutilizzabili?

---

## 13. Punti narrativi da NON dimenticare

- **Disponibilità**: Michele ha già detto a Giovanni "buon periodo per iniziare è fine giugno", coerente con la storia "la startup ha finito i fondi". Mantenere coerenza.
- **Relocation**: Michele sta valutando il trasferimento a Bolzano, ma prenderà casa in affitto solo dopo il periodo di prova. Flessibilità/remote serve solo nella fase di inserimento.
- **Apertura freelance/P.IVA**: già accennata a Giovanni, non ai founder. Giovanni se l'è segnata.
- **BacaroTech**: menzionarla come prova di leadership e visibilità, non come hobby. Media partner di eventi tech, interviste video ai relatori.
- **NON**: parlare male della startup precedente. NON menzionare spontaneamente il licenziamento. NON oversellare Svelte (loro lo usano davvero, sa più di Michele).

---

*Documento generato il 10 maggio 2026 — pronto per essere usato come briefing in altri progetti/conversazioni.*