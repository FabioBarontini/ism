-- 1. Tabella Utenti
CREATE TABLE utenti (
    id_utente SERIAL PRIMARY KEY,
    nickname VARCHAR(50) UNIQUE NOT NULL,
    nome VARCHAR(50) NOT NULL,
    classe VARCHAR(10) NOT NULL,
    data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabella Aggiornamenti Giornalieri
CREATE TABLE aggiornamenti_giornalieri (
    id_aggiornamento SERIAL PRIMARY KEY,
    id_utente INT REFERENCES utenti(id_utente) ON DELETE CASCADE,
    data DATE DEFAULT CURRENT_DATE,
    ore_sonno INT CHECK (ore_sonno BETWEEN 0 AND 12),
    livello_energia INT CHECK (livello_energia BETWEEN 1 AND 10),
    stress INT CHECK (stress BETWEEN 1 AND 10),
    ansia INT CHECK (ansia BETWEEN 1 AND 10),
    voglia_studiare INT CHECK (voglia_studiare BETWEEN 1 AND 10),
    numero_caffe INT CHECK (numero_caffe BETWEEN 0 AND 10),
    ore_studio INT CHECK (ore_studio BETWEEN 0 AND 12),
    minuti_social INT CHECK (minuti_social BETWEEN 0 AND 300),
    crisi_esistenziali INT CHECK (crisi_esistenziali BETWEEN 0 AND 10),
    non_ce_la_faccio INT DEFAULT 0,
    panico_notturno BOOLEAN DEFAULT FALSE,
    senso_colpa BOOLEAN DEFAULT FALSE,
    controllo_calendario INT DEFAULT 0,
    probabilita_bocciatura INT CHECK (probabilita_bocciatura BETWEEN 0 AND 100),
    tanto_manca_poco INT DEFAULT 0,
    CONSTRAINT unique_user_date UNIQUE (id_utente, data)
);

-- 3. Tabella Avanzamento Materie
CREATE TABLE avanzamento_materie (
    id_avanzamento SERIAL PRIMARY KEY,
    id_utente INT REFERENCES utenti(id_utente) ON DELETE CASCADE,
    data DATE DEFAULT CURRENT_DATE,
    prima_prova INT CHECK (prima_prova BETWEEN 0 AND 100),
    seconda_prova INT CHECK (seconda_prova BETWEEN 0 AND 100),
    materia_1 VARCHAR(50), avanzamento_1 INT CHECK (avanzamento_1 BETWEEN 0 AND 100),
    materia_2 VARCHAR(50), avanzamento_2 INT CHECK (avanzamento_2 BETWEEN 0 AND 100),
    materia_3 VARCHAR(50), avanzamento_3 INT CHECK (avanzamento_3 BETWEEN 0 AND 100),
    materia_4 VARCHAR(50), avanzamento_4 INT CHECK (avanzamento_4 BETWEEN 0 AND 100)
);

-- 4. Tabella Muro dei Messaggi
CREATE TABLE muro_messaggi (
    id_messaggio SERIAL PRIMARY KEY,
    id_utente INT REFERENCES utenti(id_utente) ON DELETE SET NULL,
    testo TEXT NOT NULL,
    is_anonimo BOOLEAN DEFAULT FALSE,
    data_invio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    likes INT DEFAULT 0
);

-- Dati Iniziali di Test (Seed)
INSERT INTO utenti (nickname, nome, classe) VALUES 
('Ansiolitico99', 'Marco', '5A'),
('CoffeeLover', 'Sofia', '5B'),
('ProcrastinatorPro', 'Luca', '5A');