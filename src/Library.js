import React, { useState } from 'react';
import './Library.css';

function Library() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: 'Tous',
    level: 'Tous',
    university: 'Toutes',
    sort: 'recent'
  });

  // Données mockées pour les documents
  const mockDocuments = [
    {
      id: 1,
      title: "Résumé Complet - Analyse Mathématique",
      type: "Résumés",
      level: "Licence",
      university: "Alger",
      subject: "Mathématiques",
      author: "Ahmed Benali",
      date: "2025-11-05",
      pages: 45,
      downloads: 342,
      rating: 4.8,
      reviews: 67,
      helpedStudents: 128,
      thumbnail: "📊"
    },
    {
      id: 2,
      title: "Mind Map - Physique Quantique",
      type: "Mind Maps",
      level: "Master",
      university: "Oran",
      subject: "Physique",
      author: "Fatima Zohra",
      date: "2025-11-03",
      pages: 12,
      downloads: 215,
      rating: 4.6,
      reviews: 43,
      helpedStudents: 89,
      thumbnail: "🧠"
    },
    {
      id: 3,
      title: "Cours Complet - Algorithmique Avancée",
      type: "PDF",
      level: "Master",
      university: "Constantine",
      subject: "Informatique",
      author: "Karim Messaoudi",
      date: "2025-11-01",
      pages: 156,
      downloads: 489,
      rating: 4.9,
      reviews: 102,
      helpedStudents: 234,
      thumbnail: "💻"
    },
    {
      id: 4,
      title: "Présentation - Chimie Organique",
      type: "Présentations",
      level: "Licence",
      university: "Alger",
      subject: "Chimie",
      author: "Samira Khelifi",
      date: "2025-10-28",
      pages: 32,
      downloads: 178,
      rating: 4.4,
      reviews: 28,
      helpedStudents: 67,
      thumbnail: "🧪"
    },
    {
      id: 5,
      title: "Résumé - Droit Constitutionnel",
      type: "Résumés",
      level: "Licence",
      university: "Oran",
      subject: "Droit",
      author: "Yacine Boudiaf",
      date: "2025-10-25",
      pages: 28,
      downloads: 267,
      rating: 4.7,
      reviews: 51,
      helpedStudents: 103,
      thumbnail: "⚖️"
    },
    {
      id: 6,
      title: "PDF - Biologie Moléculaire",
      type: "PDF",
      level: "Doctorat",
      university: "Constantine",
      subject: "Biologie",
      author: "Nadia Hamidi",
      date: "2025-10-22",
      pages: 89,
      downloads: 156,
      rating: 4.5,
      reviews: 32,
      helpedStudents: 53,
      thumbnail: "🔬"
    }
  ];

  const topResources = [
    { title: "Analyse Mathématique", downloads: 489 },
    { title: "Algorithmique Avancée", downloads: 342 },
    { title: "Droit Constitutionnel", downloads: 267 },
    { title: "Physique Quantique", downloads: 215 },
    { title: "Chimie Organique", downloads: 178 }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters({ ...filters, [filterType]: value });
  };

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filters.type === 'Tous' || doc.type === filters.type;
    const matchesLevel = filters.level === 'Tous' || doc.level === filters.level;
    const matchesUniversity = filters.university === 'Toutes' || doc.university === filters.university;
    
    return matchesSearch && matchesType && matchesLevel && matchesUniversity;
  });

  return (
    <div className="library-container">
      {/* Header avec recherche et filtres */}
      <div className="library-header">
        <h1>📚 Bibliothèque Collaborative</h1>
        <p className="subtitle">Partagez et accédez aux ressources académiques</p>
        
        <div className="search-section">
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Rechercher par mots-clés..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="filters-section">
          <div className="filter-group">
            <label>📖 Type :</label>
            <select value={filters.type} onChange={(e) => handleFilterChange('type', e.target.value)}>
              <option>Tous</option>
              <option>Résumés</option>
              <option>PDF</option>
              <option>Mind Maps</option>
              <option>Présentations</option>
            </select>
          </div>

          <div className="filter-group">
            <label>🎓 Niveau :</label>
            <select value={filters.level} onChange={(e) => handleFilterChange('level', e.target.value)}>
              <option>Tous</option>
              <option>Licence</option>
              <option>Master</option>
              <option>Doctorat</option>
            </select>
          </div>

          <div className="filter-group">
            <label>🏫 Université :</label>
            <select value={filters.university} onChange={(e) => handleFilterChange('university', e.target.value)}>
              <option>Toutes</option>
              <option>Alger</option>
              <option>Oran</option>
              <option>Constantine</option>
            </select>
          </div>

          <div className="filter-group">
            <label>📊 Popularité :</label>
            <select value={filters.sort} onChange={(e) => handleFilterChange('sort', e.target.value)}>
              <option value="recent">Plus récents</option>
              <option value="downloads">Plus téléchargés</option>
              <option value="rating">Mieux notés</option>
            </select>
          </div>
        </div>
      </div>

      <div className="library-content">
        {/* Zone principale - Grille de documents */}
        <div className="documents-grid">
          {filteredDocuments.map(doc => (
            <div key={doc.id} className="document-card">
              <div className="document-thumbnail">
                <span className="thumbnail-icon">{doc.thumbnail}</span>
              </div>
              
              <div className="document-content">
                <h3 className="document-title">{doc.title}</h3>
                
                <div className="document-tags">
                  <span className="tag tag-subject">{doc.subject}</span>
                  <span className="tag tag-level">{doc.level}</span>
                  <span className="tag tag-type">{doc.type}</span>
                </div>

                <div className="document-metadata">
                  <p className="metadata-item">
                    <span className="metadata-label">Ajouté par</span>
                    <span className="metadata-value">{doc.author}</span>
                  </p>
                  <p className="metadata-item">
                    <span className="metadata-label">📅</span>
                    <span className="metadata-value">{doc.date}</span>
                  </p>
                  <p className="metadata-item">
                    <span className="metadata-label">📄</span>
                    <span className="metadata-value">{doc.pages} pages</span>
                  </p>
                  <p className="metadata-item">
                    <span className="metadata-label">📥</span>
                    <span className="metadata-value">{doc.downloads} téléchargements</span>
                  </p>
                </div>

                <div className="document-rating">
                  <span className="rating-stars">⭐ {doc.rating}/5</span>
                  <span className="rating-count">({doc.reviews} avis)</span>
                </div>

                <div className="document-utility">
                  <span className="utility-badge">✅ A aidé {doc.helpedStudents} étudiants</span>
                </div>

                <div className="document-actions">
                  <button className="btn-action btn-preview">
                    <span>👁️</span> Aperçu
                  </button>
                  <button className="btn-action btn-download">
                    <span>📥</span> Télécharger
                  </button>
                  <div className="vote-buttons">
                    <button className="btn-vote btn-useful" title="Utile">👍</button>
                    <button className="btn-vote btn-not-useful" title="Pas utile">👎</button>
                  </div>
                  <button className="btn-action btn-comment">
                    <span>💬</span> Commenter
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar droite */}
        <aside className="library-sidebar">
          <div className="sidebar-section add-resource">
            <button className="btn-add-resource">
              <span className="add-icon">➕</span>
              <span>Partager un document</span>
            </button>
          </div>

          <div className="sidebar-section top-resources">
            <h3>🏆 Top ressources du mois</h3>
            <ul className="top-list">
              {topResources.map((resource, index) => (
                <li key={index} className="top-item">
                  <span className="top-rank">#{index + 1}</span>
                  <div className="top-info">
                    <p className="top-title">{resource.title}</p>
                    <p className="top-downloads">📥 {resource.downloads} téléchargements</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section statistics">
            <h3>📈 Statistiques</h3>
            <div className="stat-item">
              <span className="stat-label">Total de documents</span>
              <span className="stat-value">1,247</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Téléchargements ce mois</span>
              <span className="stat-value">3,542</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Contributeurs actifs</span>
              <span className="stat-value">428</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Library;
