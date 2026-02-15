import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { WorkshopCard } from '../components/WorkshopCard';
import { workshops, userName, userInitials } from '../data/workshops';

const ateliersAvenir = workshops.filter((w) => w.isEnrolled && w.status === 'upcoming');
const ateliersEnCours: typeof workshops = [];
const ateliersTermines: typeof workshops = [];

export function MyWorkshops() {
  const navigate = useNavigate();

  const handleDetails = (id: string) => {
    navigate(`/atelier/${id}`);
  };

  const handleEnroll = () => {}

  return (
    <div className="skillhub-app">
      <Header userName={userName} userInitials={userInitials} />
      <main className="skillhub-main skillhub-mesateliers-main">
        <h1 className="skillhub-mesateliers-title">Mes Ateliers</h1>

        <section className="skillhub-mesateliers-section">
          <h2 className="skillhub-mesateliers-section-title">
            Ateliers à venir ({ateliersAvenir.length})
          </h2>
          <hr className="skillhub-mesateliers-hr" />
          <div className="skillhub-mesateliers-grid skillhub-mesateliers-cards">
            {ateliersAvenir.map((workshop) => (
              <WorkshopCard
                key={workshop.id}
                workshop={workshop}
                onDetails={handleDetails}
                onEnroll={handleEnroll}
              />
            ))}
          </div>
        </section>

        <section className="skillhub-mesateliers-section">
          <h2 className="skillhub-mesateliers-section-title">
            Ateliers en cours ({ateliersEnCours.length})
          </h2>
          <hr className="skillhub-mesateliers-hr" />
        </section>

        <section className="skillhub-mesateliers-section">
          <h2 className="skillhub-mesateliers-section-title">
            Ateliers terminés ({ateliersTermines.length})
          </h2>
          <hr className="skillhub-mesateliers-hr" />
        </section>
      </main>
    </div>
  );
}
