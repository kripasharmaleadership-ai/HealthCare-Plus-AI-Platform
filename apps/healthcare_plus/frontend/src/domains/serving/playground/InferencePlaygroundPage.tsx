import { useRef, useState, type FormEvent } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { PageHeader } from "../../../components/navigation/PageHeader";
import { SectionHeader } from "../../../components/common/SectionHeader";
import { PredictionResultCard } from "../../../components/common/PredictionResultCard";
import { ErrorState } from "../../../components/common/ErrorState";
import { SelectField } from "../../../components/forms/SelectField";
import { getModels, runInference } from "../../../services/api/servingApi";
import { useToast } from "../../../app/providers/ToastProvider";

export function InferencePlaygroundPage() {
  const { showToast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const models = useQuery({ queryKey: ["serving", "models"], queryFn: getModels });
  const [payload, setPayload] = useState('{\n  "age": 58,\n  "chronic_condition_count": 2\n}');
  const mutation = useMutation({
    mutationFn: runInference,
    onSuccess: () => showToast("success", "Inference request complete"),
    onError: () => showToast("error", "Inference request failed"),
  });

  const modelOptions = (models.data?.data ?? []).map((m) => m.name);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    mutation.mutate({
      modelName: String(formData.get("modelName")),
      payload,
    });
  }

  const result = mutation.data?.data;

  return (
    <div className="page-stack">
      <PageHeader title="Inference Playground" description="Send a sample request to a deployed model and inspect the raw response." />
      <section className="panel">
        <SectionHeader title="Request" />
        <form ref={formRef} className="form-grid" onSubmit={handleSubmit}>
          {modelOptions.length > 0 ? (
            <SelectField name="modelName" label="Model" defaultValue={modelOptions[0]} options={modelOptions} />
          ) : null}
          <label style={{ gridColumn: "1 / -1" }}>
            Request Payload (JSON)
            <textarea
              value={payload}
              onChange={(event) => setPayload(event.target.value)}
              rows={6}
              style={{
                width: "100%",
                fontFamily: "monospace",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--md-outline-variant)",
                background: "var(--md-surface-container)",
                color: "var(--md-on-surface)",
                padding: "12px",
              }}
            />
          </label>
          <div className="form-actions">
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Running..." : "Run Inference"}
            </button>
          </div>
        </form>
      </section>
      {mutation.isError ? <ErrorState title="Inference failed" message="The model did not return a response. Please try again." /> : null}
      {result ? (
        <PredictionResultCard
          title="Inference Response"
          items={[
            { label: "Model Version", value: result.modelVersion },
            { label: "Latency", value: `${result.latencyMs}ms` },
            { label: "Raw Response", value: <code>{result.rawResponse}</code> },
          ]}
        />
      ) : null}
    </div>
  );
}
