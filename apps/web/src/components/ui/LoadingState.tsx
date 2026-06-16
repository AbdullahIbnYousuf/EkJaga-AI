type LoadingStateProps = {
  label?: string;
};

export function LoadingState({ label = "Loading" }: LoadingStateProps) {
  return (
    <div className="state-panel surface-inset" role="status" aria-live="polite">
      <span className="loading-dot" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
