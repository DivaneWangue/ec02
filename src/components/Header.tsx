import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { label: 'Tableau de bord', href: '/' },
  { label: 'Tous les ateliers', href: '/' },
  { label: 'Mes ateliers', href: '/mes-ateliers' },
  { label: 'Espace formateur', href: '#' },
];

interface HeaderProps {
  userName: string;
  userInitials: string;
}

export function Header({ userName, userInitials }: HeaderProps) {
  return (
    <header className="skillhub-header">
      <div className="skillhub-header-inner">
        <Link to="/" className="skillhub-logo">
          <span className="skillhub-logo-icon">S</span>
          <span className="skillhub-logo-text">SkillHub</span>
        </Link>
        <nav className="skillhub-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.href}
              className={({ isActive }) =>
                `skillhub-nav-link${isActive ? ' skillhub-nav-link-active' : ''}`
              }
              end={link.href === '/'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="skillhub-user">
          <span className="skillhub-avatar">{userInitials}</span>
          <span className="skillhub-user-name">{userName}</span>
        </div>
      </div>
    </header>
  );
}
