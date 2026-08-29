export type SelectFieldSpec = {
  name: string;
  label: string;
  defaultValue: string;
  options: string[];
};

export function SelectField({ name, label, defaultValue, options }: SelectFieldSpec) {
  return (
    <label>
      {label}
      <select name={name} defaultValue={defaultValue} required>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
