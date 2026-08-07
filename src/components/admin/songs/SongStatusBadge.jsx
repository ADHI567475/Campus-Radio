export default function SongStatusBadge({ status }) {

  const styles = {
    ACTIVE: "bg-green-500/20 text-green-300",
    DRAFT: "bg-yellow-500/20 text-yellow-300",
    DISABLED: "bg-red-500/20 text-red-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || styles.ACTIVE
      }`}
    >
      {status}
    </span>
  );
}