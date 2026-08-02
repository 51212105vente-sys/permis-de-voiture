import { useState } from 'react';
import './AdminPage.css';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [demandes, setDemandes] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/demandes', {
        headers: { 'x-admin-password': password },
      });

      if (!res.ok) {
        setError('Mot de passe incorrect');
        return;
      }

      const data = await res.json();
      setDemandes(data);
      setAuthenticated(true);
      sessionStorage.setItem('adminPassword', password);
    } catch {
      setError('Impossible de se connecter au serveur');
    } finally {
      setLoading(false);
    }
  }

  async function refreshDemandes() {
    const storedPassword = sessionStorage.getItem('adminPassword') || password;
    const res = await fetch('/api/demandes', {
      headers: { 'x-admin-password': storedPassword },
    });
    if (res.ok) {
      setDemandes(await res.json());
    }
  }

  async function deleteDemande(id) {
    const storedPassword = sessionStorage.getItem('adminPassword') || password;
    await fetch(`/api/demandes/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': storedPassword },
    });
    refreshDemandes();
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleString('fr-FR');
  }

  if (!authenticated) {
    return (
      <div className="admin-page">
        <div className="admin-login">
          <h1>Espace administrateur</h1>
          <p>Consultez les demandes des clients</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
            {error && <p className="admin-error">{error}</p>}
          </form>
          <p className="admin-hint">Mot de passe par défaut : admin2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-header">
        <h1>Demandes clients</h1>
        <div className="admin-actions">
          <button type="button" onClick={refreshDemandes}>Actualiser</button>
          <span>{demandes.length} demande(s)</span>
        </div>
      </header>

      {demandes.length === 0 ? (
        <p className="admin-empty">Aucune demande pour le moment.</p>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Pays</th>
                <th>Nom</th>
                <th>Naissance</th>
                <th>Ville</th>
                <th>Pièce d'ID</th>
                <th>Catégorie</th>
                <th>WhatsApp</th>
                <th>E-mail</th>
                <th>Langue</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {demandes.map((d) => (
                <tr key={d.id}>
                  <td>{formatDate(d.createdAt)}</td>
                  <td>{d.countryName}</td>
                  <td>{d.nom}</td>
                  <td>{d.lieuNaissance}</td>
                  <td>{d.villeResidence}</td>
                  <td>{d.numeroIdentite}</td>
                  <td>{d.categorie}</td>
                  <td><a href={`https://wa.me/${(d.whatsapp || '').replace(/\D/g, '')}`} target="_blank" rel="noreferrer">{d.whatsapp}</a></td>
                  <td><a href={`mailto:${d.email}`}>{d.email}</a></td>
                  <td>{d.language}</td>
                  <td>
                    <button type="button" className="delete-btn" onClick={() => deleteDemande(d.id)}>
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
