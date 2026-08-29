import { useRef, useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { PredictionResultCard } from "../../../components/common/PredictionResultCard";
import { ErrorState } from "../../../components/common/ErrorState";
import { ConfirmationDialog } from "../../../components/common/ConfirmationDialog";
import { NumberField, type NumberFieldSpec } from "../../../components/forms/NumberField";
import { SelectField } from "../../../components/forms/SelectField";
import { TornadoChart } from "../../../components/charts/TornadoChart";
import { predictCost } from "../../../services/api/costApi";
import { useToast } from "../../../app/providers/ToastProvider";

const procedureTypeOptions = ["Outpatient Surgery", "Diagnostic Imaging", "Physical Therapy", "Inpatient Stay", "Preventive Care"];
const regionOptions = ["Northeast", "Midwest", "South", "West"];

const numberFields: NumberFieldSpec[] = [
  { name: "age", label: "Patient Age", defaultValue: 58, min: 0, step: 1 },
  { name: "chronicConditionCount", label: "Chronic Condition Count", defaultValue: 2, min: 0, step: 1 },
  { name: "priorAdmissions", label: "Prior Admissions (12mo)", defaultValue: 1, min: 0, step: 1 },
  { name: "lengthOfStay", label: "Expected Length of Stay (days)", defaultValue: 3, min: 0, step: 1 },
];

export function CostEstimatorPage() {
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const mutation = useMutation({
    mutationFn: predictCost,
    onSuccess: () => showToast("success", "Cost estimate ready"),
    onError: () => showToast("error", "Could not estimate cost for this case"),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutation.mutate({
      age: Number(formData.get("age")),
      chronicConditionCount: Number(formData.get("chronicConditionCount")),
      priorAdmissions: Number(formData.get("priorAdmissions")),
      procedureType: String(formData.get("procedureType")),
      lengthOfStay: Number(formData.get("lengthOfStay")),
      region: String(formData.get("region")),
    });
  }

  const result = mutation.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Cost Estimator" description="Estimate expected healthcare cost for a patient case and see the leading cost drivers." />
      <section className="panel">
        <SectionHeader title="Case Inputs" />
        <form
          ref={formRef}
          className="form-grid"
          onSubmit={handleSubmit}
          onReset={(event) => {
            event.preventDefault();
            setConfirmResetOpen(true);
          }}
        >
          {numberFields.slice(0, 3).map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <SelectField name="procedureType" label="Procedure Type" defaultValue={procedureTypeOptions[0]} options={procedureTypeOptions} />
          {numberFields.slice(3).map((field) => (
            <NumberField key={field.name} {...field} />
          ))}
          <SelectField name="region" label="Region" defaultValue={regionOptions[0]} options={regionOptions} />
          <div className="form-actions">
            <button type="reset" className="secondary-button">
              Reset
            </button>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Estimating..." : "Estimate Cost"}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? <ErrorState title="Cost estimate failed" message="We could not estimate cost for this case. Please try again." /> : null}
      {result ? (
        <PredictionResultCard
          title="Cost Estimate"
          items={[
            { label: "Predicted Cost", value: `$${result.predictedCost.toLocaleString()}` },
            { label: "Estimated Range", value: `$${result.costRangeLow.toLocaleString()} – $${result.costRangeHigh.toLocaleString()}` },
            { label: "Model Version", value: result.modelVersion },
            { label: "Top Cost Drivers", value: <TornadoChart data={result.costDrivers.map((d) => ({ label: d.label, value: d.impact }))} /> },
          ]}
        />
      ) : null}
      <ConfirmationDialog
        open={confirmResetOpen}
        title="Reset the form?"
        description="This clears every field back to its default value and the current estimate."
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
