type ConfusionMatrixProps = {
  truePositive: number;
  falsePositive: number;
  falseNegative: number;
  trueNegative: number;
};

export function ConfusionMatrix({ truePositive, falsePositive, falseNegative, trueNegative }: ConfusionMatrixProps) {
  const max = Math.max(truePositive, falsePositive, falseNegative, trueNegative, 1);
  const cells: Array<{ label: string; value: number; tone: "success" | "error" }> = [
    { label: "True Positive", value: truePositive, tone: "success" },
    { label: "False Positive", value: falsePositive, tone: "error" },
    { label: "False Negative", value: falseNegative, tone: "error" },
    { label: "True Negative", value: trueNegative, tone: "success" },
  ];

  return (
    <div className="confusion-matrix">
      {cells.map((cell) => (
        <div
          key={cell.label}
          className={`confusion-cell tone-${cell.tone}`}
          style={{ ["--cell-opacity" as string]: Math.max(0.15, cell.value / max) }}
        >
          <strong>{cell.value.toLocaleString()}</strong>
          <span>{cell.label}</span>
        </div>
      ))}
    </div>
  );
}
