import { useState } from "react";
import { LineChart } from "./LineChart";

type ThresholdSliderProps = {
  min?: number;
  max?: number;
  step?: number;
  defaultValue: number;
  precisionAt: (threshold: number) => number;
  recallAt: (threshold: number) => number;
  onChange?: (value: number) => void;
};

export function ThresholdSlider({ min = 0, max = 1, step = 0.01, defaultValue, precisionAt, recallAt, onChange }: ThresholdSliderProps) {
  const [value, setValue] = useState(defaultValue);
  const samples = 20;
  const precisionPoints = Array.from({ length: samples + 1 }, (_, i) => precisionAt((i / samples) * (max - min) + min));
  const recallPoints = Array.from({ length: samples + 1 }, (_, i) => recallAt((i / samples) * (max - min) + min));
  const markerIndex = Math.round(((value - min) / (max - min)) * samples);

  return (
    <div className="threshold-slider">
      <input
        className="range-input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value);
          setValue(next);
          onChange?.(next);
        }}
      />
      <div className="threshold-slider-readout">
        <span>
          Threshold: <strong>{value.toFixed(2)}</strong>
        </span>
        <span>
          Precision: <strong>{Math.round(precisionAt(value) * 100)}%</strong>
        </span>
        <span>
          Recall: <strong>{Math.round(recallAt(value) * 100)}%</strong>
        </span>
      </div>
      <LineChart
        series={[
          { label: "Precision", color: "var(--blue)", points: precisionPoints },
          { label: "Recall", color: "var(--amber)", points: recallPoints },
        ]}
        markerIndex={markerIndex}
      />
    </div>
  );
}
