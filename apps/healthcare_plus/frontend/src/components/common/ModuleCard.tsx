import { Link } from "react-router-dom";
import type { ModuleDef } from "../navigation/moduleConfig";
import { Sparkline } from "../charts/Sparkline";

type ModuleCardProps = {
  module: ModuleDef;
  statValue: string;
  statLabel: string;
  trend?: number[];
};

export function ModuleCard({ module, statValue, statLabel, trend }: ModuleCardProps) {
  return (
    <Link to={module.pages[0].to} className={`module-card accent-${module.accent}`}>
      <div className="module-card-icon">
        <module.icon size={22} />
      </div>
      <h3>{module.label}</h3>
      <p>{module.description}</p>
      <div className="module-card-stat">
        <strong>{statValue}</strong>
        <span>{statLabel}</span>
      </div>
      {trend && trend.length > 1 ? (
        <div className="module-card-trend">
          <Sparkline data={trend} tone="accent" width={96} height={26} />
        </div>
      ) : null}
    </Link>
  );
}
