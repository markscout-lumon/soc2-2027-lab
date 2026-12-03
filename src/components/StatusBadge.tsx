const styles: Record<string, string> = {
  pass: "badge badge-ok",
  operating: "badge badge-ok",
  deviation: "badge badge-warn",
  soon: "badge badge-soon",
  designed: "badge badge-soon",
  gap: "badge badge-warn",
  connected: "badge badge-ok",
  degraded: "badge badge-warn",
  disconnected: "badge badge-warn",
  preventive: "badge",
  detective: "badge",
};

export function StatusBadge({
  value,
  label,
}: {
  value: string;
  label?: string;
}) {
  return (
    <span className={styles[value] ?? "badge"}>{label ?? value}</span>
  );
}
