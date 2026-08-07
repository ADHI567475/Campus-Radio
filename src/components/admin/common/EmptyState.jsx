export default function EmptyState({
  title,
  description,
}) {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center">

      <h3 className="text-xl font-semibold text-white">
        {title}
      </h3>

      <p className="mt-3 text-zinc-400">
        {description}
      </p>

    </div>
  );
}