import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { TornadoChart } from "../../../components/charts/TornadoChart";
import { getRiskExplainability, scoreRisk } from "../../../services/api/riskApi";

export function RiskExplainabilityPage() {
  const explainability = useQuery({ queryKey: ["risk", "explainability"], queryFn: getRiskExplainability });
  const lastPrediction = useQuery({
    queryKey: ["risk", "sample"],
    queryFn: () =>
      scoreRisk({ age: 61, chronicConditionCount: 2, recentAdmissions: 1, medicationCount: 4, socialRiskFactors: 1 }),
  });

  return (
    <div className="page-stack">
      <PageHeader title="Risk Explainability" description="Understand which factors drive the risk score for a representative case." />
      <section className="panel">
        <SectionHeader title="Score Breakdown" description="A representative patient's risk score, decomposed by category." />
        {explainability.data ? (
          <dl className="result-list">
            {explainability.data.data.breakdown.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </section>
      <section className="panel">
        <SectionHeader title="Top Risk Factors" />
        {lastPrediction.data ? (
          <TornadoChart data={lastPrediction.data.data.topRiskFactors.map((f) => ({ label: f.label, value: f.impact }))} />
        ) : null}
      </section>
    </div>
  );
}
