# 🎬 Netflix Clone – React + OMDb

Clone della home page di Netflix realizzato in **React** come progetto della **Settimana 9** del corso Epicode.
I film vengono caricati in tempo reale dall'**OMDb API** e per ogni film è possibile leggere, scrivere ed eliminare recensioni tramite la **Strive School API**.

---

## ✨ Funzionalità

### Base
- **Interfaccia Netflix** divisa in componenti React: navbar, intestazione "TV Shows" con menu *Genres*, gallerie e footer
- **3 gallerie di saghe** (Harry Potter, Avengers, Star Wars) ottenute riutilizzando lo stesso componente `Gallery` con props diverse
- **Fetch dei film da OMDb** al caricamento di ogni galleria (`componentDidMount`)
- **Layout responsive**: 6 poster per riga su desktop, 3 su tablet, 2 su smartphone

### Extra
- **Loader e gestione errori**: spinner durante il caricamento e messaggi chiari in caso di problemi (chiave non valida, film non trovato, errore di rete)
- **Ricerca** dalla navbar: si scrive un titolo, si preme Invio e compare la galleria *Search results*
- **Modale delle recensioni** al clic su un poster:
  - intestazione con il **poster sfocato** sullo sfondo, titolo e anno del film
  - **riepilogo dei voti**: media e barre con la distribuzione da 1 a 5 stelle
  - card di ogni recensione con **avatar colorato**, **email dell'autore**, **stelle** e **data relativa** ("2 ore fa", con la data completa nel tooltip)
  - votazione con **stelle cliccabili** ed etichetta (*Pessimo → Capolavoro*)
  - **eliminazione con conferma**: il cestino compare al passaggio del mouse e chiede conferma prima di cancellare
  - le proprie recensioni sono evidenziate con il badge **"Tu"**

---

## 🛠️ Tecnologie

| Tecnologia | Utilizzo |
|---|---|
| [React](https://react.dev/) | Interfaccia a componenti (funzione e classe) |
| [Vite](https://vite.dev/) | Ambiente di sviluppo e build |
| [React Bootstrap](https://react-bootstrap.github.io/) + [Bootstrap 5](https://getbootstrap.com/) | Griglia, navbar, modale, spinner, alert (tema scuro con `data-bs-theme="dark"`) |
| [React Icons](https://react-icons.github.io/react-icons/) | Icone (stelle, cestino, social, campanella…) |
| [OMDb API](https://www.omdbapi.com/) | Dati e poster dei film |
| [Strive School API](https://striveschool-api.herokuapp.com/) | Salvataggio delle recensioni (GET, POST, DELETE) |

---

## 🚀 Installazione e avvio

### 1. Clona la repository
```bash
git clone https://github.com/adrisantangelo/Progetto-Settimana-9.git
cd Progetto-Settimana-9
```

### 2. Installa le dipendenze
```bash
npm install
```

### 3. Crea il file `.env`
Nella cartella principale del progetto (accanto a `package.json`) crea un file `.env`:

```env
# Chiave OMDb: registrati gratis su https://www.omdbapi.com/apikey.aspx
VITE_OMDB_KEY=la-tua-chiave-omdb

# Token personale Strive School (per le recensioni)
VITE_API_TOKEN=il-tuo-token-strive-school

# (Facoltativo) La tua email Strive School: mostra il cestino e il badge "Tu" solo sulle tue recensioni
VITE_USER_EMAIL=tua.email@esempio.com
```

> ⚠️ Il file `.env` è incluso nel `.gitignore` e **non va mai caricato su GitHub**.
> Le variabili devono iniziare con `VITE_` per essere lette da Vite. Dopo ogni modifica al file, riavvia il server.

### 4. Avvia il progetto
```bash
npm run dev
```
Apri il link mostrato nel terminale (di solito `http://localhost:5173`).

---

## 📁 Struttura del progetto

```
src/
├── components/
│   ├── MyNav.jsx           # Navbar con barra di ricerca
│   ├── TVShowsHeader.jsx   # "TV Shows" + menu Genres + icone griglia
│   ├── Gallery.jsx         # Galleria di film (fetch OMDb) + modale recensioni
│   ├── Loading.jsx         # Spinner di caricamento
│   ├── ErrorAlert.jsx      # Messaggio di errore
│   ├── MyFooter.jsx        # Footer con link e social
│   ├── CommentArea.jsx     # Recensioni di un film (GET + DELETE)
│   ├── RatingSummary.jsx   # Media voti e barre di distribuzione
│   ├── CommentList.jsx     # Lista delle recensioni
│   ├── SingleComment.jsx   # Card della recensione con eliminazione e conferma
│   ├── AddComment.jsx      # Form per una nuova recensione (POST)
│   ├── StarRating.jsx      # Stelle in sola lettura (anche mezze stelle)
│   └── StarInput.jsx       # Stelle cliccabili con etichetta
├── utils/
│   └── timeAgo.js          # Data relativa ("2 ore fa") con Intl.RelativeTimeFormat
├── config.js               # URL delle API, chiavi e header di autorizzazione
├── App.jsx                 # Composizione della pagina e stato della ricerca
├── main.jsx                # Punto d'ingresso e import di Bootstrap
└── index.css               # Stili in tema Netflix
```

---

## 🔌 API utilizzate

### OMDb
| Richiesta | Endpoint |
|---|---|
| Ricerca film per titolo | `GET https://www.omdbapi.com/?apikey=KEY&s=harry+potter&type=movie` |

La lista dei film si trova nella proprietà `Search` della risposta. Se un film non viene trovato, OMDb risponde comunque con status 200 ma con `Response: "False"`, quindi l'errore va controllato leggendo il JSON.

### Strive School – Recensioni
Tutte le richieste richiedono l'header `Authorization: Bearer <token>`.

| Azione | Metodo | Endpoint |
|---|---|---|
| Leggere le recensioni di un film | `GET` | `/api/comments/:imdbID` |
| Pubblicare una recensione | `POST` | `/api/comments/` con body `{ comment, rate, elementId }` |
| Eliminare una recensione | `DELETE` | `/api/comments/:commentId` |

L'`imdbID` del film viene usato come `elementId`, così ogni recensione resta collegata al suo film.

---

## 💻 Codice

Alcuni estratti commentati delle parti più interessanti del progetto.

### Data relativa – `utils/timeAgo.js`

Trasforma la data di una recensione in un testo leggibile come "5 minuti fa", "ieri" o "2 settimane fa".

```js
// Unità di tempo dalla più grande alla più piccola, con i secondi che contengono
const UNITS = [
  ['year', 31536000],
  ['month', 2592000],
  ['week', 604800],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
]

// Formattatore nativo di JavaScript in italiano.
// numeric: 'auto' scrive "ieri" invece di "1 giorno fa"
const rtf = new Intl.RelativeTimeFormat('it', { numeric: 'auto' })

export const timeAgo = (dateString) => {
  if (!dateString) return ''

  // Differenza in secondi tra la data della recensione e adesso.
  // È negativa perché la recensione è nel passato: così il risultato sarà "... fa"
  const seconds = (new Date(dateString) - new Date()) / 1000

  // Usa la prima unità in cui la differenza ci sta almeno una volta intera
  // (90 minuti → "1 ora fa", 3 giorni → "3 giorni fa")
  for (const [unit, secondsInUnit] of UNITS) {
    if (Math.abs(seconds) >= secondsInUnit) {
      return rtf.format(Math.round(seconds / secondsInUnit), unit)
    }
  }

  // Meno di un minuto
  return 'adesso'
}
```

### Avatar colorato – `components/SingleComment.jsx`

Ogni autore ha un avatar con l'iniziale dell'email e un colore che resta sempre lo stesso.

```jsx
// Ricava un colore dall'email: somma i codici di tutti i caratteri
// e usa il resto della divisione per 360 come tonalità (0–360).
// La stessa email produce sempre lo stesso colore.
const colorFromEmail = (email) => {
  const sum = [...email].reduce((total, char) => total + char.charCodeAt(0), 0)
  return `hsl(${sum % 360}, 55%, 40%)`
}

// Nel render: cerchio colorato con l'iniziale maiuscola dell'email
<div className="comment-avatar" style={{ backgroundColor: colorFromEmail(author) }}>
  {author[0].toUpperCase()}
</div>
```

### Eliminazione con conferma – `components/SingleComment.jsx`

Il primo clic sul cestino apre solo la conferma: la recensione viene eliminata solo cliccando "Elimina".

```jsx
state = {
  confirming: false, // true quando è visibile la richiesta di conferma
  deleting: false,   // true mentre il server sta eliminando la recensione
}

handleConfirmDelete = async () => {
  // Disabilita i bottoni e mostra lo spinner
  this.setState({ deleting: true })

  // onDelete arriva da CommentArea e restituisce true se l'eliminazione è riuscita
  const deleted = await this.props.onDelete(this.props.comment._id)

  // Se qualcosa va storto la card torna normale.
  // Se invece va a buon fine non serve fare nulla:
  // la lista si ricarica e questa card sparisce da sola
  if (!deleted) {
    this.setState({ deleting: false, confirming: false })
  }
}
```

```jsx
// Il cestino si vede solo sulle proprie recensioni e quando la conferma è chiusa
{canDelete && !confirming && (
  <button
    type="button"
    className="delete-btn"
    aria-label="Elimina recensione"
    onClick={() => this.setState({ confirming: true })} // primo clic: apre la conferma
  >
    <FaTrashAlt />
  </button>
)}
```

---

## 📚 Concetti messi in pratica

- Componenti **a funzione** e **a classe**
- **Props** per passare dati e funzioni tra componenti (i dati scendono, gli eventi risalgono)
- **State** e `setState` nei componenti a classe
- Ciclo di vita: **`componentDidMount`** per caricare i dati
- Uso della **`key`** per far ripartire un componente da zero (galleria dei risultati di ricerca)
- **Fetch** con `async/await`, `try/catch/finally` e controllo di `response.ok` e degli status (401, 404)
- **Input controllati** e gestione dei form
- **Variabili d'ambiente** con Vite (`import.meta.env`)
- Rendering condizionale e liste con `.map()`, `.filter()`, `.reduce()`, `.sort()`

---

## 🧭 Approccio e risorse

Per ottenere un buon risultato ho provato a utilizzare diverse tecniche che non sono state affrontate durante le ore di lezione, studiandole in autonomia dalla documentazione esterna. In particolare ho approfondito `Intl.RelativeTimeFormat` per le date relative, `backdrop-filter` per l'intestazione sfocata, l'uso della `key` per far ripartire un componente e le variabili d'ambiente di Vite.

Per capire il funzionamento delle varie funzioni ho consultato fonti attendibili:

- [W3Schools](https://www.w3schools.com/) – per ripassare velocemente sintassi ed esempi
- [MDN Web Docs](https://developer.mozilla.org/) – per la documentazione ufficiale di JavaScript, CSS e delle Web API
- [Stack Overflow](https://stackoverflow.com/) – per trovare soluzioni a problemi ed errori specifici
- **Claude** – per spiegazioni e pulizia di codice

---

## 👤 Autore

**Adriano Sant'Angelo** – [@adrisantangelo](https://github.com/adrisantangelo-prog)

Progetto realizzato a scopo didattico per il corso [Epicode](https://epicode.com/). Netflix è un marchio registrato di Netflix, Inc.; questo progetto non è affiliato né approvato da Netflix.
