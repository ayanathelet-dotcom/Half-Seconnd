export default function EmptyState({ title, text, action }) {
  return (
    <div className="rounded-3xl border border-dashed border-line bg-white/50 px-6 py-14 text-center">
      <p className="display text-2xl">{title}</p>
      {text && <p className="mx-auto mt-2 max-w-sm text-mute">{text}</p>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
