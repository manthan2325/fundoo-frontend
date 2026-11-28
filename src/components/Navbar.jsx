import { useNavigate } from 'react-router-dom';
import Icon from './Icon';
import SearchBar from './SearchBar';
import useAuth from '../hooks/useAuth';

export default function Navbar({ query, onQueryChange, onToggleSidebar }) {
  const { email, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <header className="navbar">
      <button type="button" className="icon-btn" aria-label="Toggle menu" onClick={onToggleSidebar}>
        <Icon name="menu" />
      </button>
      <span className="brand">Fundoo Notes</span>
      <SearchBar value={query} onChange={onQueryChange} />
      <div className="navbar-user">
        {email && <span className="navbar-email">{email}</span>}
        <button type="button" className="btn btn-quiet" onClick={handleLogout}>
          <Icon name="logout" size={18} />
          <span>Log out</span>
        </button>
      </div>
    </header>
  );
}
