/* ==========================================================================
   QuizHead — word bank
   Le chiavi di questo oggetto DEVONO combaciare con gli id in CATEGORIES
   (js/app.js). Aggiungere una categoria = aggiungere una voce qui + una là.
   ========================================================================== */

window.QuizHead = window.QuizHead || {};

window.QuizHead.words = {

  /* ------------------------------------------------------------- storia -- */
  storia: [
    "Rivoluzione Francese", "Impero Romano", "Giulio Cesare", "Napoleone Bonaparte",
    "Rosa Parks", "Prima Guerra Mondiale", "Seconda Guerra Mondiale", "Guerra Fredda",
    "Caduta del Muro di Berlino", "Pipino Il Breve", "Cristoforo Colombo", "Charles Dickens", "Medioevo",
    "Fascismo", "Marco Polo", "Leonardo da Vinci",
    "Crociate", "Peste", "J.F. Kennedy", "Rivoluzione Industriale",
    "Piano Marshall", "Risorgimento",
    "11 settembre 2001", "Unità d'Italia", "Benito Mussolini", "Adolf Hitler",
    "Resistenza partigiana", "25 Aprile", "Hiroshima",
    "Neil Armstrong", "Romolo e Remo", "Mahatma Gandhi",
    "Martin Luther King", "Nelson Mandela", "Dante Alighieri", "Guerra del Vietnam",
    "Rivoluzione Russa", "Lenin", "Stalin", "Franklin D. Roosevelt", "Titanic",
    "Caccia alle streghe", "Alessandro Magno", "Potenze dell'Asse", "Martin Lutero", "Riforma Protestante",
    "Carlo Magno", "Sacro Romano Impero",
    "Scoperta dell'America", "Papa Francesco", "Guerra dei Cent'anni",
    "Giovanna d'Arco", "Anarchia", "Colosseo", "Guerra di Troia", "Omero", "Virgilio",
    "Trattato di Versailles", "Proibizionismo", "Re Sole", "Disfatta di Caporetto", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Pablo Picasso", "Vincent van Gogh", "Claude Monet", "Edvard Munch"
  ],

  /* ---------------------------------------------------------- filosofia -- */
  filosofia: [
    "Socrate", "Platone", "Aristotele", "Karl Marx", "Friedrich Nietzsche", 
    "Pitagora", "Cartesio", "Sigmund Freud", "Seneca", "Galileo Galilei", 
    "Il mito della caverna", "Penso dunque sono", "So di non sapere", 
    "Carpe Diem", "Essere o non essere", "Il senso della vita", 
    "Karma", "Yin e Yang", "Libero arbitrio", "Destino", 
    "Anima", "Coscienza", "Inconscio", "Il bene e il male", 
    "Utopia", "Illuminismo", "Pessimismo", "Stoicismo", "Ateismo", 
    "Buddismo", "Meditazione", "Complesso di Edipo", "The Truman Show", 
    "Il superuomo", "Dei dell'Olimpo", "Déjà vu", 
    "Dilemma morale", "Comunismo", "Capitalismo", "Ragione", 
    "Istinto","Ottimismo", "Cinismo", "Empatia", "Etica"
  ],

  /* ---------------------------------------------------------- anatomia --- */
  anatomia: [
    // Corpo di tutti i giorni: le parole facili che tengono vivo il turno.
    "Testa", "Capelli", "Fronte", "Sopracciglia", "Ciglia", "Occhio", "Naso",
    "Bocca", "Labbra", "Denti", "Lingua", "Guancia", "Mento", "Orecchio",
    "Collo", "Nuca", "Spalla", "Braccio", "Gomito", "Polso", "Mano", "Dita",
    "Pollice", "Mignolo", "Unghie", "Petto", "Schiena", "Pancia", "Fianchi",
    "Anca", "Coscia", "Ginocchio", "Gamba", "Caviglia", "Piede", "Tallone",
    "Alluce", "Pelle", "Barba", "Cervicale",

    // Organi e strutture: più impegnative, ma tutte di uso comune.
    "Cuore", "Cervello", "Polmoni", "Fegato", "Reni", "Stomaco", "Intestino",
    "Pancreas", "Milza", "Cistifellea", "Esofago", "Trachea", "Diaframma",
    "Vescica", "Tiroide", "Femore", "Tibia", "Clavicola", "Scapola", "Sterno",
    "Costole", "Colonna vertebrale", "Bacino", "Rotula", "Cranio", "Mandibola",
    "Bicipite", "Tricipite", "Quadricipite", "Polpaccio", "Gluteo",
    "Addominali", "Tendine d'Achille", "Legamento crociato", "Menisco",
    "Globuli rossi", "Globuli bianchi", "Piastrine", "Neurone",
    "Midollo spinale", "Nervo sciatico", "Cervelletto", "Retina", "Timpano",
    "Papille gustative",

    // Reparto goliardico: sempre anatomia, ma di quella che fa ridere.
    "Sburra", "Scoreggia", "Rutto", "Caccola", "Moccio", "Ascella", "Doppio mento", "Cellulite",
    "Smagliature", "Emorroidi", "Prostata", "Testicoli", "Pene", "Placenta", "Cordone ombelicale",
    "Ombelico", "Capezzolo", "Chiappe", "Ano", "Coccige", "Singhiozzo", "Pelle d'oca",
    "Livido", "Callo", "Verruca", "Peluria"
  ],

  /* ----------------------------------------------------------- scienze --- */
  scienze: [
    "Fotosintesi clorofilliana", "Mitosi", "Meiosi", "DNA", "RNA", "Cromosoma",
    "Gene", "Mutazione genetica", "Evoluzione", "Charles Darwin",
    "Selezione naturale", "Cellula", "Mitocondrio", "Ribosoma", "Batterio",
    "Virus", "Vaccino", "Anticorpo", "Ecosistema", "Catena alimentare",
    "Fotone", "Forza di gravità", "Isaac Newton", "Albert Einstein",
    "Teoria della relatività", "Buco nero", "Big Bang", "Via Lattea",
    "Supernova", "Sistema solare", "Marte", "Giove", "Saturno", "Cometa",
    "Eclissi solare", "Maree", "Terremoto", "Vulcano",
    "Effetto serra", "Riscaldamento globale", "Buco nell'ozono",
    "Ciclo dell'acqua", "Evaporazione", "Tavola periodica", "Idrogeno",
    "Ossigeno", "Carbonio", "Atomo", "Elettrone", "Neutrone", "Molecola",
    "Reazione chimica", "Acidi e basi", "Energia cinetica", "Elettromagnetismo",
    "Corrente elettrica", "Radioattività", "Fissione nucleare",
    "Fusione nucleare", "Velocità della luce", "Onde sonore"
  ],

  /* -------------------------------------------------------------- mimo --- */
  mimo: [
    "Fare squat", "Guidare", "Lavarsi i denti", "Suonare la chitarra", "Mescolare",
    "Nuotare a rana", "Fare le valigie",
    "Infilare il filo nell'ago", "Fare la cacca",
    "Aprire una bottiglia di vino", "Fare una foto di gruppo", "Stirare",
    "Salire le scale", "Fare surf",
    "Scalare una montagna", "Pescare", "Giocare a tennis", "Fare la ruota", "Truccarsi",
    "Asciugarsi i capelli", "Rispondere al telefono", "Stendere il bucato",
    "Passare l'aspirapolvere", "Innaffiare le piante", "Sbucciare una banana",
    "Bere un caffè", "Fare le bolle di sapone",
    "Dirigere un'orchestra", "Fare karate",
    "Scivolare", "Spegnere la sveglia", "Fare yoga", "Mungere una mucca",
    "Remare in barca", "Andare in bici in salita", "Giocare a bowling",
    "Lanciare le freccette",
    "Fare la fila alle poste", "Mangiare un gelato che si scioglie",
    "Litigare al telefono", "Impastare una torta", "Soffiare le candeline",
    "Spalare la neve", "Arrampicarsi su un albero"
  ],

  /* ----------------------------------------------------------- canzoni --- */
  // Lista chiusa, fornita a mano: sostituisce del tutto quella generata.
  canzoni: [
    "Daddy Cool", "DAVVERODAVVERO", "Gangnam Style", "Bam Bam",
    "Kriminal", "S.P.Q.R.", "Marina", "Andiamo A Comandare",
    "Maledetta primavera", "Roma - Bangkok", "Maracanã",
    "Magnifico", "Senza Pagare VS T-Pain", "Vorrei ma non posto",
    "Tranne Te", "MIU MIU", "TT LE GIRLZ", "Che Ne Sanno I 2000", "50 Special", "Gli anni (96)",
    "Il Più Grande Spettacolo Dopo Il Big Bang", "Un Raggio Di Sole",
    "Rozzi", "Auto tedesca", "Gotham", "TU CON CHI FAI L'AMORE", "Call Me Maybe",
    "Set Fire to the Rain", "Someone Like You", "Skyfall", "Smack That",
    "Gimme More", "I Kissed A Girl", "Hot N Cold",
    "Teenage Dream", "Last Friday Night (T.G.I.F.)", "Firework",
    "The One That Got Away", "California Gurls", "All I want for Christmas Is You",
    "La Primavera (Vivaldi)", "Mamma Mia (ABBA)"
  ],

  /* ----------------------------------------------------------- persone --- */
  // Lista chiusa, fornita a mano: non generare né aggiungere nomi qui.
  persone: [
    "Tommy", "Paoletto", "Sebi", "Giovanni", "Marta", "Diego", "Shiva",
    "Marino Marini", "Claudio (l'AI)",

    // Personaggi pubblici.
    "Francesco Gabbani", "Alfonso Signorini", "Gerry Scotti", "Kimi Antonelli",
    "Sfera Ebbasta", "Berlusconi", "Salvini", "Schlein", "P Diddy", "Epstein",
    "Bossetti", "Yara Gambirasio", "Filippo Turetta", "Trump"
  ],

  /* --------------------------------------------------- ex utenti gmail --- */
  // Le nostre cose: battute e ricordi del gruppo.
  gmail: [
    "Karaoke", "Walkie talkie", "Gin tonic", "Campari", "Compagni di corso",
    "Briscola", "Tressette", "Non siamo nello stesso corso", "Il telefono di Tommy",
    "Il cinese", "Salvatore Aranzulla", "Spada laser di Diego", "Il letto di Diego",
    "Paoletto_bulletto", "Tortiera", "Spotify Wrapped", "Elettrochimica", "Gass"
  ],

  /* ------------------------------------------------------------ luoghi --- */
  luoghi: [
    "Berlino", "Amsterdam", "Portello", "Divi", "Alibi", "Mercolegin",
    "Mensa Piovego", "Melette", "Colli Euganei"
  ],

  /* ------------------------------------------------------------- sport --- */
  sport: [
    "Pallavolo", "Tennis", "Basket", "Calcio", "Bowling", "Biliardo",
    "Pattinaggio sul ghiaccio"
  ],

  /* -------------------------------------------------------------- film --- */
  film: [
    "Suicide Squad", "Doomsday", "Mary Poppins", "Quasi amici"
  ]
};
