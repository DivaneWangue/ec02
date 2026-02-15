import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { WelcomeBanner } from '../components/WelcomeBanner';
import { FiltersSidebar } from '../components/FiltersSidebar';
import { WorkshopCard } from '../components/WorkshopCard';
import { workshops, userName, userInitials } from '../data/workshops';
export function Dashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [level, setLevel] = useState('');

  const filteredWorkshops = useMemo(() => {
    return workshops.filter((w) => {
      const matchSearch =
        !search || w.title.toLowerCase().includes(search.toLowerCase());
      const matchCategory =
        !category || w.category.toLowerCase() === category.toLowerCase();
      return matchSearch && matchCategory;
    });
  }, [search, category, level]);

  const handleReset = () => {
    setSearch('');
    setCategory('');
    setLevel('');
  };

  const handleDetails = (id: string) => {
    navigate(`/atelier/${id}`);
  };

  const handleEnroll = (id: string) => {
    console.log('Enroll', id);
  };

  return (
    <div className="skillhub-app">
      <Header userName={userName} userInitials={userInitials} />
      <main className="skillhub-main">
        <WelcomeBanner userName={userName} />
        <div className="skillhub-content">
          <FiltersSidebar
            searchValue={search}
            onSearchChange={setSearch}
            categoryValue={category}
            onCategoryChange={setCategory}
            levelValue={level}
            onLevelChange={setLevel}
            onReset={handleReset}
          />
          <section className="skillhub-workshops">
            <h2 className="skillhub-workshops-title">Ateliers disponibles</h2>
            <div className="skillhub-workshops-grid">
              {filteredWorkshops.map((workshop) => (
                <WorkshopCard
                  key={workshop.id}
                  workshop={workshop}
                  onDetails={handleDetails}
                  onEnroll={handleEnroll}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
