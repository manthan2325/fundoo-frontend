import { NavLink } from 'react-router-dom';
import Icon from './Icon';
import { getLabelName } from '../utils/noteFields';
import { FEATURES } from '../services/endpoints';

const MAIN_LINKS = [
  { to: '/dashboard', label: 'Notes', icon: 'note' },
  ...(FEATURES.reminders ? [{ to: '/reminders', label: 'Reminders', icon: 'bell' }] : []),
  { to: '/archive', label: 'Archive', icon: 'archive' },
  { to: '/trash', label: 'Trash', icon: 'trash' },
];

const linkClass = ({ isActive }) => (isActive ? 'side-link active' : 'side-link');

export default function Sidebar({ labels, open, onNavigate }) {
  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <nav aria-label="Main">
        {MAIN_LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} className={linkClass} onClick={onNavigate}>
            <Icon name={link.icon} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      {FEATURES.labels && (
      <nav aria-label="Labels" className="side-labels">
        <p className="side-heading">Labels</p>
        {labels.map((label) => (
          <NavLink key={label.id} to={`/labels/${label.id}`} className={linkClass} onClick={onNavigate}>
            <Icon name="tag" />
            <span>{getLabelName(label)}</span>
          </NavLink>
        ))}
        <NavLink to="/labels" end className={linkClass} onClick={onNavigate}>
          <Icon name="edit" />
          <span>Edit labels</span>
        </NavLink>
      </nav>
      )}
    </aside>
  );
}
