export function LoadingState({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="state-card loading-state" aria-busy="true">
      {label}
    </div>
  );
}
