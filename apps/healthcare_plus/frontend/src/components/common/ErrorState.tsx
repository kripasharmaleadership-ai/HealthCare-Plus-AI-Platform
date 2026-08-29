export function ErrorState({ title, message }: { title: string; message: string }) {
  return (
    <div className="state-card error-state" role="alert">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}
