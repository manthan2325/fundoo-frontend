import Icon from './Icon';

export default function EmptyState({ icon = 'note', title, hint }) {
  return (
    <div className="empty-state">
      <Icon name={icon} size={44} />
      <h3>{title}</h3>
      {hint && <p>{hint}</p>}
    </div>
  );
}
