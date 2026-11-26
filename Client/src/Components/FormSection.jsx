export default function FormSection({ icon: Icon, title, children }) {
    return (
      <section className="card form-section">
        <div className="section-head">
          {Icon && <span className="section-icon"><Icon size={16} /></span>}
          <h2>{title}</h2>
        </div>
        <div className="field-grid">{children}</div>
      </section>
    );
  }