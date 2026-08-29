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
import { classifyClaim } from "../../../services/api/classificationApi";
import { useToast } from "../../../app/providers/ToastProvider";
import type { ClaimClassificationResult } from "../../../types/healthcare";

const serviceTypeOptions = ["Outpatient", "Inpatient", "Emergency", "Diagnostic Imaging", "Physical Therapy"];
const providerSpecialtyOptions = ["Primary Care", "Cardiology", "Orthopedics", "Radiology", "Physical Therapy"];

const numberFields: NumberFieldSpec[] = [
  { name: "billedAmount", label: "Billed Amount ($)", defaultValue: 640, min: 0 },
];

const outcomeTone: Record<ClaimClassificationResult["outcome"], "success" | "warning" | "error"> = {
  "Likely Approved": "success",
  "Needs Review": "warning",
  "Likely Denied": "error",
};

export function ClassifyClaimPage() {
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: classifyClaim,
    onSuccess: (response) => showToast(response.data.outcome === "Likely Denied" ? "error" : "success", `Classification complete: ${response.data.outcome}`),
    onError: () => showToast("error", "Could not classify this claim"),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutation.mutate({
      serviceType: String(formData.get("serviceType")),
      diagnosisCode: String(formData.get("diagnosisCode")),
      billedAmount: Number(formData.get("billedAmount")),
      providerSpecialty: String(formData.get("providerSpecialty")),
    });
  }

  const result = mutation.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Classify Claim" description="Predict the category and likely outcome for a claim before it's adjudicated." />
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
          <label>
            Diagnosis Code
            <input name="diagnosisCode" type="text" defaultValue="M54.5" required />
          </label>
          {numberFields.map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <SelectField name="providerSpecialty" label="Provider Specialty" defaultValue={providerSpecialtyOptions[0]} options={providerSpecialtyOptions} />
          <div className="form-actions">
            <button type="reset" className="secondary-button">
              Reset
            </button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Classifying..." : "Classify Claim"}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? <ErrorState title="Classification failed" message="We could not classify this claim. Please try again." /> : null}
      {result ? (
        <PredictionResultCard
          title="Classification Result"
          items={[
            { label: "Predicted Category", value: result.category },
            { label: "Outcome", value: <StatusBadge label={result.outcome} tone={outcomeTone[result.outcome]} /> },
            { label: "Confidence", value: <RadialGauge value={result.confidence} label="Confidence" size={110} strokeWidth={10} tone="success" /> },
            { label: "Model Version", value: result.modelVersion },
            { label: "Contributing Factors", value: <TornadoChart data={result.contributingFactors.map((f) => ({ label: f.label, value: f.impact }))} /> },
          ]}
        />
      ) : null}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset the form?"
        description="This clears every field back to its default value and the current classification result."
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
