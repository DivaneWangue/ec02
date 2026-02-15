import type { Workshop } from '../types/workshop';

interface WorkshopCardProps {
  workshop: Workshop;
  onDetails: (id: string) => void;
  onEnroll: (id: string) => void;
}

export function WorkshopCard({ workshop, onDetails, onEnroll }: WorkshopCardProps) {
  const progressPercent = (workshop.enrolledCount / workshop.capacity) * 100;

  return (
    <article className="skillhub-workshop-card">
      <div
        className="skillhub-workshop-card-header"
        style={{ backgroundColor: workshop.headerColor }}
      >
        <h3 className="skillhub-workshop-card-title">{workshop.title}</h3>
        <span className="skillhub-workshop-card-badge">
          {workshop.status === 'upcoming' ? 'upcoming' : "S'inscrire"}
        </span>
      </div>
      <div className="skillhub-workshop-card-body">
        <p className="skillhub-workshop-card-subtitle">
          {workshop.shortTitle ?? workshop.title}
        </p>
        <p className="skillhub-workshop-card-desc">{workshop.description}</p>
        <p className="skillhub-workshop-card-meta">
          Instructeur: {workshop.instructor}
        </p>
        <p className="skillhub-workshop-card-meta">
          Date: {workshop.date} · Durée: {workshop.durationMinutes}min
        </p>
        <div className="skillhub-workshop-card-progress">
          <div
            className="skillhub-workshop-card-progress-bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="skillhub-workshop-card-count">
          {workshop.enrolledCount}/{workshop.capacity}
        </p>
        <div className="skillhub-workshop-card-tags">
          {workshop.tags.map((tag) => (
            <span key={tag} className="skillhub-workshop-card-tag">
              {tag}
            </span>
          ))}
        </div>
        <div className="skillhub-workshop-card-actions">
          <button
            type="button"
            className="skillhub-btn skillhub-btn-outline"
            onClick={() => onDetails(workshop.id)}
          >
            Détails
          </button>
          <button
            type="button"
            className={`skillhub-btn ${workshop.isEnrolled ? 'skillhub-btn-enrolled' : 'skillhub-btn-primary'}`}
            onClick={() => !workshop.isEnrolled && onEnroll(workshop.id)}
            disabled={workshop.isEnrolled}
          >
            {workshop.isEnrolled ? (
              <>
                <span className="skillhub-btn-icon">✓</span>
                Inscrit
              </>
            ) : (
              "S'inscrire"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
