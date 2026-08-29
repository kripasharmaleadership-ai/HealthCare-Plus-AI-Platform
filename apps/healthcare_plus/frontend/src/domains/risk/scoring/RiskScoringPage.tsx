import { useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { PredictionResultCard } from "../../../components/common/PredictionResultCard";
import { RiskBadge } from "../../../components/common/RiskBadge";
import { ErrorState } from "../../../components/common/ErrorState";
import { ConfirmationDialog } from "../../../components/common/ConfirmationDialog";
import { NumberField, type NumberFieldSpec } from "../../../components/forms/NumberField";
import { RiskScoreCard } from "../../../components/common/RiskScoreCard";
import { scoreRisk } from "../../../services/api/riskApi";
import { useToast } from "../../../app/providers/ToastProvider";
import { toneForRiskLevel } from "../../../utils/tone";

const numberFields: NumberFieldSpec[] = [
  { name: "age", label: "Patient Age", defaultValue: 61, min: 0, step: 1 },
  { name: "chronicConditionCount", label: "Chronic Condition Count", defaultValue: 2, min: 0, step: 1 },
  { name: "recentAdmissions", label: "Recent Admissions (12mo)", defaultValue: 1, min: 0, step: 1 },
  { name: "medicationCount", label: "Active Medication Count", defaultValue: 4, min: 0, step: 1 },
  { name: "socialRiskFactors", label: "Social Risk Factors (0-5)", defaultValue: 1, min: 0, max: 5, step: 1 },
];

export function RiskScoringPage() {
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: scoreRisk,
    onSuccess: (response) => showToast(response.data.riskLevel === "HIGH" ? "error" : "success", `Risk score computed: ${response.data.riskLevel}`),
    onError: () => showToast("error", "Could not compute a risk score"),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutation.mutate({
      age: Number(formData.get("age")),
      chronicConditionCount: Number(formData.get("chronicConditionCount")),
      recentAdmissions: Number(formData.get("recentAdmissions")),
      medicationCount: Number(formData.get("medicationCount")),
      socialRiskFactors: Number(formData.get("socialRiskFactors")),
    });
  }

  const result = mutation.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Risk Scoring" description="Score a patient or claim for downstream care-management prioritization." />
      <section className="panel">
        <SectionHeader title="Patient Inputs" />
        <form
          ref={formRef}
          className="form-grid"
          onSubmit={handleSubmit}
          onReset={(event) => {
            event.preventDefault();
            setConfirmResetOpen(true);
          }}
        >
          {numberFields.map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <div className="form-actions">
            <button type="reset" className="secondary-button">
              Reset
            </button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Scoring..." : "Compute Risk Score"}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? <ErrorState title="Risk scoring failed" message="We could not compute a risk score. Please try again." /> : null}
      {result ? (
        <PredictionResultCard
          title="Risk Result"
          items={[
            {
              label: "Risk Score",
              value: (
                <RiskScoreCard
                  score={result.riskScore}
                  tone={toneForRiskLevel(result.riskLevel)}
                  breakdown={[{ label: "Risk Level", value: result.riskLevel }]}
                />
              ),
            },
            { label: "Risk Level", value: <RiskBadge level={result.riskLevel} /> },
            { label: "Recommendation", value: result.recommendation },
            { label: "Model Version", value: result.modelVersion },
          ]}
        />
      ) : null}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset the form?"
        description="This clears every field back to its default value and the current risk result."
        confirmLabel="Reset"
        tone="danger"
        onConfirm={() => {
          formRef.current?.reset();
          mutation.reset();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
}
