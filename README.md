# QuizHead

Il gioco della parola sulla fronte, versione **ex utenti gmail**.
Si tiene il telefono sulla fronte, la squadra suggerisce e tu provi a indovinare la parola che non vedi.

👉 **Gioca qui:** https://saramacri04.github.io/QuizHead/

Basato su [QuizHead di Anna](https://github.com/annamarinii/QuizHead), con le parole del nostro gruppo.

---

## Come si gioca

1. **Apri il link dal telefono** (Safari su iPhone, Chrome su Android).
2. **Scegli le squadre** (da 2 a 8) e scrivi i nomi dei giocatori.
   La partita dura tanti giri quanti sono i giocatori della squadra più numerosa: così ognuno tiene il telefono almeno una volta.
3. **Scegli la durata del turno**: 60, 90 o 120 secondi.
4. **Penitenze** (attivabili o no): a fine giro la squadra con meno punti paga pegno.
5. **Scegli le categorie** che vuoi (o "Seleziona tutte") e premi **Inizia a giocare**.
6. Al primo avvio il telefono chiede l'accesso ai **sensori di movimento**: tocca **Consenti**.

### Durante il turno

- Passa il telefono a chi tocca e premi **Sono pronto**.
- Mettilo **in orizzontale sulla fronte**, con lo schermo verso gli altri. Parte il conto alla rovescia 3, 2, 1.
- La tua squadra ti fa indovinare la parola (a parole o a gesti, se è un mimo).
- **Inclina in avanti** (schermo verso il pavimento) ➜ **indovinato**, +1 punto.
- **Inclina indietro** (schermo verso il soffitto) ➜ **passo**, si va alla parola dopo.
- Quando il tempo finisce vedi le parole indovinate e quelle passate, poi tocca alla squadra successiva.
- A fine partita c'è la classifica e si può rigiocare.

### Categorie

| | Categoria | | Categoria |
|---|---|---|---|
| 🫀 | Anatomia | 🎭 | Mimo (da fare a gesti) |
| 🏛️ | Storia | ⚽ | Sport |
| 🧠 | Filosofia | 🎬 | Film |
| 🔬 | Scienze | 📍 | Luoghi |
| 🎵 | Canzoni | 👥 | Persone |
| 📧 | Ex utenti gmail | | |

---

## Se qualcosa non va

- **Inclinare non fa niente:** su iPhone vai in *Impostazioni → Safari → Avanzate* e controlla che "Movimento e orientamento" sia attivo, poi ricarica la pagina. Se hai premuto "Non consentire", chiudi la scheda e riaprila.
  Se il sensore non risponde, dopo qualche secondo compaiono comunque due bottoni **Passo / Indovinato** da toccare.
- **Lo schermo si spegne:** il gioco prova a tenerlo acceso, ma se succede alza la luminosità o togli il risparmio energetico.
- **Da computer:** si gioca con le frecce ⬇️ (o spazio) per *indovinato* e ⬆️ per *passo*.
- **Come app:** dal browser usa *Condividi → Aggiungi alla schermata Home* (iPhone) o *⋮ → Aggiungi a schermata Home* (Android) e si apre a schermo intero.

---

## Modificare le parole

Tutte le parole sono in [`js/words.js`](js/words.js), una lista per categoria.

- **Aggiungere o togliere una parola:** modifica la lista della categoria e salva (anche direttamente da GitHub con l'icona ✏️).
- **Aggiungere una categoria:** aggiungi una nuova lista in `js/words.js` e una riga con lo stesso `id` nell'elenco `CATEGORIES` in [`js/app.js`](js/app.js), per esempio:
  ```js
  // js/words.js
  cibo: ["Pizza", "Spritz", "Tiramisù"],

  // js/app.js
  { id: 'cibo', label: 'Cibo', icon: '🍕' },
  ```
- **Penitenze:** sono in [`js/dares.js`](js/dares.js).

Dopo ogni modifica GitHub Pages aggiorna il sito da solo in un paio di minuti.

---

## Provarlo sul proprio computer

È tutto HTML, CSS e JavaScript, senza niente da installare. Per farlo girare in locale:

```bash
git clone https://github.com/saramacri04/QuizHead.git
cd QuizHead
python3 -m http.server 8000
```

poi apri http://localhost:8000.
I sensori del telefono funzionano solo da un indirizzo `https://`, quindi per provarlo davvero sul telefono usa il link di GitHub Pages.

## Pubblicarlo con GitHub Pages

Nella repo: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
Dopo un paio di minuti il gioco è su `https://<username>.github.io/QuizHead/`.
