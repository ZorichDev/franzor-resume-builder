import { Plus, Trash2 } from "lucide-react";

export default function RepeatableList({ items, onChange, emptyItem, renderItem, addLabel = "Add item" }) {
  const update = (index, patch) => {
    const next = [...items];
    next[index] = { ...next[index], ...patch };
    onChange(next);
  };

  const remove = (index) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const add = () => onChange([...items, { ...emptyItem }]);

  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={i} className="relative rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => remove(i)}
            className="absolute right-3 top-3 text-slate-400 hover:text-red-500"
            aria-label="Remove"
          >
            <Trash2 size={16} />
          </button>
          {renderItem(item, (patch) => update(i, patch))}
        </div>
      ))}
      <button type="button" onClick={add} className="btn-secondary w-full sm:w-auto">
        <Plus size={16} /> {addLabel}
      </button>
    </div>
  );
}
