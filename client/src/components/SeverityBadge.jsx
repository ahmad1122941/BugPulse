export default function SeverityBadge({ severity }) {
  return <span className={`badge badge-sev-${severity}`}>{severity}</span>;
}
