const express = require('express');
const app = express();
app.use(express.json());

// Database simulato in memoria (sostituire con client Supabase/Knex in produzione)
let aggiornamenti = [];
let utenti = [{ id_utente: 1, nickname: 'Ansiolitico99', nome: 'Marco', classe: '5A' }];
let messaggi = [];

// Funzione di utilità per calcolare l'ISM e determinare lo stato psicofisico dello studente
function calcolaISM(dati) {
    const caffeEccessivi = dati.numero_caffe > 4 ? (dati.numero_caffe - 4) * 2 : 0;
    
    // Formula base ISM modificata per la gestione dei pesi positivi e negativi
    let score = (dati.ore_sonno * 2) 
                + (dati.livello_energia * 3) 
                + (dati.ore_studio) 
                - (dati.stress * 2) 
                - (dati.ansia * 2) 
                - (dati.crisi_esistenziali) 
                - caffeEccessivi;

    // Normalizzazione del punteggio grezzo in una scala finale compresa tra 0 e 100
    let ismFinale = Math.min(100, Math.max(0, Math.round(((score + 40) / 100) * 100)));
    
    let stato = "";
    if (ismFinale <= 30) stato = "COLLASSO IMMINENTE";
    else if (ismFinale <= 60) stato = "SITUAZIONE CRITICA";
    else if (ismFinale <= 80) stato = "SOPRAVVIVENZA PROBABILE";
    else stato = "ESSERE LEGGENDARIO";

    return { valore: ismFinale, stato: stato };
}

// 1. POST /api/aggiornamento
app.post('/api/aggiornamento', (req, res) => {
    const dati = req.body;
    aggiornamenti.push(dati);
    const risorsaIsm = calcolaISM(dati);
    res.status(201).json({ message: "Dati salvati", ism: risorsaIsm });
});

// 2. GET /api/indice/{utente}
app.get('/api/indice/:id_utente', (req, res) => {
    const userUpdates = aggiornamenti.filter(a => a.id_utente == req.params.id_utente);
    if(userUpdates.length === 0) return res.status(404).json({ error: "Nessun dato per questo utente" });
    
    const ultimoAggiornamento = userUpdates[userUpdates.length - 1];
    res.json(calcolaISM(ultimoAggiornamento));
});

// 3. GET /api/statistiche (Medie aggregate della classe)
app.get('/api/statistiche', (req, res) => {
    if(aggiornamenti.length === 0) return res.json({ message: "Nessun dato disponibile" });
    
    const count = aggiornamenti.length;
    const somme = aggiornamenti.reduce((acc, curr) => {
        acc.stress += curr.stress;
        acc.ansia += curr.ansia;
        acc.sonno += curr.ore_sonno;
        acc.studio += curr.ore_studio;
        return acc;
    }, { stress: 0, ansia: 0, sonno: 0, studio: 0 });

    res.json({
        stress_medio: somme.stress / count,
        ansia_media: somme.ansia / count,
        sonno_medio: somme.sonno / count,
        studio_medio: somme.studio / count
    });
});

// 4. POST e GET /api/messaggi
app.post('/api/messaggi', (req, res) => {
    const msg = { id_messaggio: messaggi.length + 1, ...req.body, likes: 0, data: new Date() };
    messaggi.unshift(msg); // L'ultimo inserito va in cima
    res.status(201).json(msg);
});

app.get('/api/messaggi', (req, res) => {
    res.json(messaggi.slice(0, 50)); // Ritorna i primi 50 messaggi più recenti
});

// 5. GET /api/classifica
app.get('/api/classifica', (req, res) => {
    // Esempio: Classifica Re del Caffè
    const reDelCaffe = [...aggiornamenti]
        .sort((a, b) => b.numero_caffe - a.numero_caffe)
        .map(a => ({ id_utente: a.id_utente, valore: a.numero_caffe }));

    res.json({ re_del_caffe: reDelCaffe.slice(0, 5) });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ISM attivo sulla porta ${PORT}`));