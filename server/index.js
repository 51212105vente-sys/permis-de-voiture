const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin2026';

// --- Mongoose Schema ---
const demandeSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4 },
  country: String,
  countryName: String,
  language: String,
  nom: String,
  lieuNaissance: String,
  villeResidence: String,
  numeroIdentite: String,
  categorie: String,
  whatsapp: String,
  email: String,
  createdAt: { type: Date, default: Date.now },
});

const Demande = mongoose.model('Demande', demandeSchema);

// --- Middleware ---
app.use(cors());
app.use(express.json());

function authMiddleware(req, res, next) {
  const password = req.headers['x-admin-password'];
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Mot de passe incorrect' });
  }
  next();
}

// --- Routes API ---
app.post('/api/demandes', async (req, res) => {
  const { country, countryName, language, nom, lieuNaissance, villeResidence, numeroIdentite, categorie, whatsapp, email } = req.body;

  if (!nom || !lieuNaissance || !villeResidence || !numeroIdentite || !categorie || !whatsapp || !email) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }

  try {
    const demande = await Demande.create({
      id: uuidv4(),
      country: country || 'FR',
      countryName: countryName || 'France',
      language: language || 'fr',
      nom, lieuNaissance, villeResidence, numeroIdentite, categorie, whatsapp, email,
    });
    res.status(201).json({ success: true, message: 'Demande enregistrée', demande });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur lors de l\'enregistrement' });
  }
});

app.get('/api/demandes', authMiddleware, async (req, res) => {
  try {
    const demandes = await Demande.find().sort({ createdAt: -1 });
    res.json(demandes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.delete('/api/demandes/:id', authMiddleware, async (req, res) => {
  try {
    await Demande.findOneAndDelete({ id: req.params.id });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// --- Serve React build in production ---
const clientDist = path.join(__dirname, '..', 'client', 'dist');
const fs = require('fs');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// --- Connexion MongoDB puis démarrage ---
if (!MONGO_URI) {
  console.error('❌ MONGO_URI manquant dans le fichier .env !');
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connecté à MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Erreur de connexion MongoDB:', err.message);
    process.exit(1);
  });
