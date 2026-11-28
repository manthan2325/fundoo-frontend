// Shared frame for login, register and password pages.
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-page">
      <aside className="auth-aside" aria-hidden="true">
        <p className="auth-brand">Fundoo Notes</p>
        <div className="sample-stack">
          <div className="sample-note sample-a">
            <strong>Groceries</strong>
            <span>Rice, lentils, curry leaves, filter coffee</span>
          </div>
          <div className="sample-note sample-b">
            <strong>Project demo</strong>
            <span>Show login, labels and search</span>
            <em className="chip chip-reminder">Fri, 4:00 PM</em>
          </div>
          <div className="sample-note sample-c">
            <strong>Reading list</strong>
            <span>Spring Security, Redis in Action</span>
          </div>
        </div>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h1>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
          {children}
          {footer && <p className="auth-footer">{footer}</p>}
        </div>
      </main>
    </div>
  );
}
