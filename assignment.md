Below the assignment for today's session. Time-boxed to 2 hours. You may use any AI assistant you like — we want to see how you use it, not whether you use it.
  
  Context

  We monitor structural health of infrastructures (bridges, tunnels, buildings). A live stream of sensor readings comes in; we render the structure in 3D and surface a synthetic 
  health index to the engineer.
  
  You can build on top of any starter you have — including your own. Pick the stack you're fastest in.
  
  What we want to see in 2 hours
  
  1. A 3D scene with at least three monitored elements (boxes, beams, cylinders — your choice) representing parts of a structure.
  2. A mock data stream (setInterval is fine, no need for a real WebSocket) that pushes a numeric reading per element every ~500ms.
  3. Each element's color reflects its current state:
    - OK (reading inside a normal range)
    - WARNING
    - ALARM
  You pick the thresholds.
  4. A side panel showing:
    - The list of elements with their current value.
    - A single aggregate health score between 0 and 1 (your formula).
    - Click on an element in the panel → camera focuses on it (or it visibly highlights).
  5. Push to a public branch when done. README explains what you decided not to do, and why.
  
  What we are not testing
  
  Not testing visual polish. Not testing exhaustive tests. Not testing perfect TypeScript.

  We are testing how you scope, how you communicate the scope, and what you ship in 2 hours.

    1. "Before I start coding, what do I want to clarify with you?" — list at least 2 ambiguities in the spec above.
  2. "What am I going to ship in 2 hours, and what am I explicitly cutting?" — say the cut list before the build list.
  3. "What's my first 10 minutes?" — concrete, not "I'll start coding".


## Issue for every point

ecco cosa farei e non farei:
allora per prima cosa ferei 3 cilindri che simulano tre piloni,
poi i dati che ricevo saranno un array per ogni elemento, così potrò lavorare
sia su un dato aggregato (media, mediana), sia ipotizzando che i sensori hanno una posizione esempio: alto, medio, basse. Inizio con il dato aggregato, ma l'interfaccia tra la sorgente dei dati e la webapp tiene conto di un array per elemento. Quindi arriviamo che avremo una matrice. 
la matrice per semplicità non sarà pesante piena di dati, ma arriveranno già dei dati puliti e sistemati.
il flusso di dati sarà inizialmente 'statico' per poter fare tutte le progettazioni, poi semi statico (setTimeout), e per finire farò una websocket perché in poco tempo ma con l'uso dell'ai posso aggiungere un server che simula questo flusso, è più semplice e si crea una situazione più vicina alla richiesta.
nella fase di valutazione del livello di allarmi avrò una funzione dedicata e inizialmente saranno considerati appunto i valori statici e l'ultimo stato, poi man mano che il MVP/POC prende forma aggiungo delle con
siderazioni temporali. La principale è quando è arrivato il flusso dati.

il pannello laterale farà vedere un dato aggregato e poi quando si entra nel dettaglio si vedrà il dato per ogni elemento. 