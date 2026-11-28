import Icon from './Icon';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <Icon name="search" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search notes"
        aria-label="Search notes"
      />
      {value && (
        <button type="button" className="icon-btn" aria-label="Clear search" onClick={() => onChange('')}>
          <Icon name="close" size={18} />
        </button>
      )}
    </div>
  );
}
