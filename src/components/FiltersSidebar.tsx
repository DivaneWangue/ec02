interface FiltersSidebarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  categoryValue: string;
  onCategoryChange: (value: string) => void;
  levelValue: string;
  onLevelChange: (value: string) => void;
  onReset: () => void;
}

export function FiltersSidebar({
  searchValue,
  onSearchChange,
  categoryValue,
  onCategoryChange,
  levelValue,
  onLevelChange,
  onReset,
}: FiltersSidebarProps) {
  return (
    <aside className="skillhub-filters">
      <h2 className="skillhub-filters-title">Filtres</h2>
      <div className="skillhub-filter-group">
        <div className="skillhub-filter-header">
          <span className="skillhub-filter-reset" onClick={onReset} role="button">
            Réinitialiser
          </span>
        </div>
        <label className="skillhub-filter-label">Rechercher</label>
        <input
          type="text"
          className="skillhub-filter-input"
          placeholder="Nom de l'atelier"
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="skillhub-filter-group">
        <label className="skillhub-filter-label">Catégorie</label>
        <select
          className="skillhub-filter-select"
          value={categoryValue}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">Toutes les catégories</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="outils">Outils</option>
        </select>
      </div>
      <div className="skillhub-filter-group">
        <label className="skillhub-filter-label">Niveau</label>
        <select
          className="skillhub-filter-select"
          value={levelValue}
          onChange={(e) => onLevelChange(e.target.value)}
        >
          <option value="">Tous les niveaux</option>
          <option value="debutant">Débutant</option>
          <option value="intermediaire">Intermédiaire</option>
          <option value="avance">Avancé</option>
        </select>
      </div>
    </aside>
  );
}
