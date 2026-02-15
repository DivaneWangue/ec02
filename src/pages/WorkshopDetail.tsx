import { useParams, useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { userName, userInitials } from '../data/workshops';
import { workshops } from '../data/workshops';
import type { Workshop } from '../types/workshop';

function getWorkshopById(id: string): Workshop | undefined {
  return workshops.find((w) => w.id === id);
}

export function WorkshopDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const workshop = id ? getWorkshopById(id) : undefined;

  if (!workshop) {
    return (
      <div className="skillhub-app">
        <Header userName={userName} userInitials={userInitials} />
        <main className="skillhub-main">
          <p>Atelier introuvable.</p>
          <button type="button" className="skillhub-btn skillhub-btn-outline" onClick={() => navigate('/')}>
            Retour
          </button>
        </main>
      </div>
    );
  }

  const displayTitle = workshop.shortTitle ?? workshop.title;
  const progressPercent = (workshop.enrolledCount / workshop.capacity) * 100;

  return (
    <div className="skillhub-app">
      <Header userName={userName} userInitials={userInitials} />
      <main className="skillhub-main skillhub-detail-main">
        <button
          type="button"
          className="skillhub-back-btn"
          onClick={() => navigate(-1)}
        >
          <span className="skillhub-back-icon">←</span>
          Retour
        </button>
        <div
          className="skillhub-detail-card"
          style={{ '--workshop-color': workshop.headerColor } as React.CSSProperties}
        >
          <div className="skillhub-detail-left">
            <div
              className="skillhub-detail-visual"
              style={{ backgroundColor: workshop.headerColor }}
            />
            <h2 className="skillhub-detail-card-title">{workshop.title}</h2>
          </div>
          <div className="skillhub-detail-right">
            <h1 className="skillhub-detail-heading">{displayTitle}</h1>
            <p className="skillhub-detail-desc">{workshop.description}</p>
            <hr className="skillhub-detail-hr" />
            <div className="skillhub-detail-grid">
              <div className="skillhub-detail-meta">
                <span className="skillhub-detail-label">Catégorie:</span>
                <span>{workshop.category}</span>
              </div>
              <div className="skillhub-detail-meta">
                <span className="skillhub-detail-label">Date:</span>
                <span>{workshop.date}</span>
              </div>
              <div className="skillhub-detail-meta">
                <span className="skillhub-detail-label">Heure:</span>
                <span>{workshop.time ?? '—'}</span>
              </div>
              <div className="skillhub-detail-meta">
                <span className="skillhub-detail-label">Durée:</span>
                <span>{workshop.durationMinutes}min</span>
              </div>
            </div>
            <hr className="skillhub-detail-hr" />
            <p className="skillhub-detail-label skillhub-detail-participants-title">
              Participants
            </p>
            <div className="skillhub-detail-progress-wrap">
              <div className="skillhub-detail-progress-bar">
                <div
                  className="skillhub-detail-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="skillhub-detail-count">
                {workshop.enrolledCount}/{workshop.capacity}
              </span>
            </div>
            <p className="skillhub-detail-tags">
              {workshop.tags.map((t) => `#${t}`).join(' ')}
            </p>
            <button
              type="button"
              className={`skillhub-detail-cta ${workshop.isEnrolled ? 'skillhub-detail-cta-enrolled' : 'skillhub-detail-cta-primary'}`}
              disabled={workshop.isEnrolled}
            >
              {workshop.isEnrolled ? (
                <>
                  <span className="skillhub-detail-cta-icon">✓</span>
                  Inscrit
                </>
              ) : (
                "S'inscrire"
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
