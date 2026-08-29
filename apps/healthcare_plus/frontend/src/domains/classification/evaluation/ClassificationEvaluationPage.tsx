import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { ConfusionMatrix } from "../../../components/charts/ConfusionMatrix";
import { DataTable, type DataTableColumn } from "../../../components/common/DataTable";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { getClassificationEvaluation } from "../../../services/api/classificationApi";

type ComparisonRow = { model: string; version: string; precision: number; recall: number; f1: number; status: string };

const columns: Array<DataTableColumn<ComparisonRow>> = [
  { key: "model", header: "Model", render: (row) => row.model, sortValue: (row) => row.model },
  { key: "version", header: "Version", render: (row) => row.version },
  { key: "precision", header: "Precision", align: "right", render: (row) => row.precision.toFixed(2), sortValue: (row) => row.precision },
  { key: "recall", header: "Recall", align: "right", render: (row) => row.recall.toFixed(2), sortValue: (row) => row.recall },
  { key: "f1", header: "F1", align: "right", render: (row) => row.f1.toFixed(2), sortValue: (row) => row.f1 },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusBadge label={row.status} tone={row.status === "Production" ? "success" : "neutral"} />,
  },
];

export function ClassificationEvaluationPage() {
  const evaluation = useQuery({ queryKey: ["classification", "evaluation"], queryFn: getClassificationEvaluation });
  const data = evaluation.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Evaluation" description="Offline evaluation metrics for the claims classification model." />
      {data ? (
        <>
          <section className="panel">
            <SectionHeader title="Summary Metrics" />
            <div className="stats-grid">
              <div className="metric-card">
                <span>Accuracy</span>
                <strong>{data.summary.accuracy.toFixed(2)}</strong>
              </div>
              <div className="metric-card">
                <span>Precision</span>
                <strong>{data.summary.precision.toFixed(2)}</strong>
              </div>
              <div className="metric-card">
                <span>Recall</span>
                <strong>{data.summary.recall.toFixed(2)}</strong>
              </div>
              <div className="metric-card">
                <span>F1</span>
                <strong>{data.summary.f1.toFixed(2)}</strong>
              </div>
            </div>
          </section>
          <section className="panel">
            <SectionHeader title="Confusion Matrix" />
            <ConfusionMatrix {...data.confusionMatrix} />
          </section>
          <section className="panel">
            <SectionHeader title="Model Version Comparison" />
            <DataTable columns={columns} rows={data.comparisonRows} getRowKey={(row) => `${row.model}-${row.version}`} />
          </section>
        </>
      ) : null}
    </div>
  );
}
