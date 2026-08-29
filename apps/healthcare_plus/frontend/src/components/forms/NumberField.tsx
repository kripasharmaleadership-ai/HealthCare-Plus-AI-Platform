export type NumberFieldSpec = {
  name: string;
  label: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number | "any";
  helpText?: string;
};

export function NumberField({ name, label, defaultValue, min, max, step = "any", helpText }: NumberFieldSpec) {
  return (
    <label>
      {label}
      <input
        name={name}
        type="number"
        step={step}
        min={min}
        max={max}
        defaultValue={defaultValue}
        required
        aria-describedby={helpText ? `${name}-help` : undefined}
      />
      {helpText ? (
        <small id={`${name}-help`} className="field-help">
          {helpText}
        </small>
      ) : null}
    </label>
  );
}
