import { useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { PredictionResultCard } from "../../../components/common/PredictionResultCard";
import { StatusBadge } from "../../../components/common/StatusBadge";
import { ErrorState } from "../../../components/common/ErrorState";
import { ConfirmationDialog } from "../../../components/common/ConfirmationDialog";
import { NumberField, type NumberFieldSpec } from "../../../components/forms/NumberField";
import { SelectField } from "../../../components/forms/SelectField";
import { RadialGauge } from "../../../components/charts/RadialGauge";
import { TornadoChart } from "../../../components/charts/TornadoChart";
import { scanClaimQuality } from "../../../services/api/claimsApi";
import { useToast } from "../../../app/providers/ToastProvider";
import type { ClaimQualityResult } from "../../../types/healthcare";

const serviceTypeOptions = ["Outpatient", "Inpatient", "Emergency", "Diagnostic Imaging", "Physical Therapy"];

const numberFields: NumberFieldSpec[] = [
  { name: "billedAmount", label: "Billed Amount ($)", defaultValue: 1240, min: 0 },
  { name: "daysToFile", label: "Days to File", defaultValue: 12, min: 0, step: 1 },
  { name: "priorClaimsCount", label: "Prior Claims (12mo)", defaultValue: 2, min: 0, step: 1 },
  { name: "diagnosisCodeCount", label: "Diagnosis Code Count", defaultValue: 3, min: 0, step: 1 },
];

const verdictTone: Record<ClaimQualityResult["verdict"], "success" | "warning" | "error"> = {
  Clean: "success",
  Flagged: "warning",
  Anomalous: "error",
};

export function ClaimsQualityPage() {
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: scanClaimQuality,
    onSuccess: (response) => showToast(response.data.verdict === "Anomalous" ? "error" : "success", `Quality scan complete: ${response.data.verdict}`),
    onError: () => showToast("error", "Could not scan this claim"),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutation.mutate({
      billedAmount: Number(formData.get("billedAmount")),
      serviceType: String(formData.get("serviceType")),
      daysToFile: Number(formData.get("daysToFile")),
      priorClaimsCount: Number(formData.get("priorClaimsCount")),
      diagnosisCodeCount: Number(formData.get("diagnosisCodeCount")),
    });
  }

  const result = mutation.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Data Quality & Anomalies" description="Scan a claim for schema issues, missing fields, and anomalous patterns." />
      <section className="panel">
        <SectionHeader title="Claim Inputs" />
        <form
          ref={formRef}
          className="form-grid"
          onSubmit={handleSubmit}
          onReset={(event) => {
            event.preventDefault();
            setConfirmResetOpen(true);
          }}
        >
          <SelectField name="serviceType" label="Service Type" defaultValue="Outpatient" options={serviceTypeOptions} />
          {numberFields.map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <div className="form-actions">
            <button type="reset" className="secondary-button">
              Reset
            </button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Scanning..." : "Run Quality Scan"}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? <ErrorState title="Quality scan failed" message="We could not scan this claim. Please try again." /> : null}
      {result ? (
        <PredictionResultCard
          title="Quality Scan Result"
          items={[
            { label: "Quality Score", value: <RadialGauge value={result.qualityScore} label="Quality" size={110} strokeWidth={10} tone={verdictTone[result.verdict]} /> },
            { label: "Verdict", value: <StatusBadge label={result.verdict} tone={verdictTone[result.verdict]} /> },
            { label: "Model Version", value: result.modelVersion },
            { label: "Contributing Signals", value: <TornadoChart data={result.anomalySignals.map((s) => ({ label: s.label, value: s.impact }))} /> },
          ]}
        />
      ) : null}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset the form?"
        description="This clears every field back to its default value and the current scan result."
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
