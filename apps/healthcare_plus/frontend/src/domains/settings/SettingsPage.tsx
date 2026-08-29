import { useState } from "react";
import { PageHeader } from "../../components/navigation/PageHeader";
import { SectionHeader } from "../../components/common/SectionHeader";

const initialToggles = [
  { key: "quality-alerts", label: "Claim data-quality alerts", description: "Notify when a claim's quality score drops below threshold.", enabled: true },
  { key: "drift-alerts", label: "Model drift alerts", description: "Notify when a monitored feature drifts beyond its bound.", enabled: true },
  { key: "weekly-digest", label: "Weekly platform digest", description: "Summarize claims, cost, and risk activity every Monday.", enabled: false },
];

export function SettingsPage() {
  const [environment, setEnvironment] = useState("local");
  const [toggles, setToggles] = useState(initialToggles);

  return (
    <div className="page-stack">
      <PageHeader title="Settings" description="Environment and notification preferences for this workspace." />

      <section className="panel">
        <SectionHeader title="Environment" description="Controls which backend the API layer targets once real endpoints exist." />
        <label className="environment-select">
          <span>Active environment</span>
          <select value={environment} onChange={(event) => setEnvironment(event.target.value)}>
            <option value="local">Local (mock data)</option>
            <option value="staging">Staging</option>
            <option value="production">Production</option>
          </select>
        </label>
      </section>

      <section className="panel">
        <SectionHeader title="Notifications" />
        <div className="toggle-list">
          {toggles.map((toggle) => (
            <div key={toggle.key} className="toggle-row">
              <div>
                <strong>{toggle.label}</strong>
                <p>{toggle.description}</p>
              </div>
              <label className={`toggle-switch ${toggle.enabled ? "on" : ""}`}>
                <input
                  type="checkbox"
                  checked={toggle.enabled}
                  onChange={() =>
                    setToggles((current) =>
                      current.map((item) => (item.key === toggle.key ? { ...item, enabled: !item.enabled } : item)),
                    )
                  }
                />
                <span className="toggle-switch-thumb" />
              </label>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
