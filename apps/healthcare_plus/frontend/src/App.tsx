const modules = [
  {
    name: "Claims Intelligence",
    status: "Coming soon",
    description: "Claims profiling, schema validation, quality checks, anomaly detection, and EDA.",
  },
  {
    name: "Cost Prediction",
    status: "Coming later",
    description: "Healthcare cost modeling, cost-driver analysis, and explainable regression workflows.",
  },
  {
    name: "Claims Classification",
    status: "Coming later",
    description: "Claims category and outcome classification for downstream business decisions.",
  },
  {
    name: "Risk Prediction",
    status: "Coming later",
    description: "Patient and claim risk scoring with transparent prediction support.",
  },
  {
    name: "Model Serving",
    status: "Coming later",
    description: "Inference endpoints and deployment-ready model execution patterns.",
  },
  {
    name: "Monitoring",
    status: "Coming later",
    description: "Operational monitoring, health checks, and drift-aware platform visibility.",
  },
];

const signals = [
  { label: "Active modules", value: "6" },
  { label: "Service boundaries", value: "Microservice-style" },
  { label: "Platform focus", value: "Healthcare" },
];

function App() {
  return (
    <main className="shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">HealthCare Plus AI Platform</p>
          <h1>Enterprise healthcare intelligence, designed as a modular platform.</h1>
          <p className="lede">
            This dashboard is the UI layer for the healthcare book project. It mirrors the backend
            module boundaries so each capability can evolve independently while staying part of one
            product.
          </p>

          <div className="signal-row">
            {signals.map((signal) => (
              <div key={signal.label} className="signal-card">
                <span>{signal.label}</span>
                <strong>{signal.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-panel">
          <div className="panel-header">
            <span>Platform layout</span>
            <strong>Healthcare-first</strong>
          </div>
          <div className="module-stack">
            {modules.slice(0, 3).map((module) => (
              <div key={module.name} className="module-chip">
                <div>
                  <strong>{module.name}</strong>
                  <p>{module.status}</p>
                </div>
                <span>{module.status}</span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Modules</p>
          <h2>Each capability is isolated as its own module and service boundary.</h2>
        </div>

        <div className="module-grid">
          {modules.map((module) => (
            <article key={module.name} className="module-card">
              <span className="status-badge">{module.status}</span>
              <h3>{module.name}</h3>
              <p>{module.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section architecture">
        <div className="section-heading">
          <p className="eyebrow">Architecture</p>
          <h2>Composed locally, deployable independently.</h2>
        </div>

        <div className="architecture-grid">
          <div className="architecture-card">
            <h3>Backend services</h3>
            <ul>
              <li>Claims Intelligence</li>
              <li>Cost Prediction</li>
              <li>Claims Classification</li>
              <li>Risk Prediction</li>
              <li>Model Serving</li>
              <li>Monitoring</li>
            </ul>
          </div>
          <div className="architecture-card accent">
            <h3>Frontend dashboard</h3>
            <p>
              The UI is intentionally separate so it can consume APIs, show platform health, and
              grow into a real operational dashboard without coupling to the service internals.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;