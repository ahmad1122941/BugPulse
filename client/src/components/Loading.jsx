export default function Loading({ message = "Loading data..." }) {
  return (
    <div className="state-box" role="status">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
