export default function StatCard({ icon: Icon, label, value, unit }) {
    return (
      <div className="stat-card">
        <span className="stat-icon"><Icon size={18} /></span>
        <div>
          <div className="stat-label">{label}</div>
          <div className="stat-value">
            {value}
            {unit && <span className="stat-unit"> {unit}</span>}
          </div>
        </div>
      </div>
    );
  }