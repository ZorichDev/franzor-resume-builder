import { Plus, Trash2 } from "lucide-react";

export default function LeveledListSection({ items = [], onChange, levels, placeholder, addLabel }) {
  const update = (i, patch) => {
    const next = [...items];
    next[i] = { ...next[i], ...patch };
    onChange(next);
  };
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  const add = () => onChange([...items, { name: "", level: levels[1] || levels[0] }]);

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            className="input flex-1"
            placeholder={placeholder}
            value={item.name}
            onChange={(e) => update(i, { name: e.target.value })}
          />
          <select className="input sm:w-40" value={item.level} onChange={(e) => update(i, { level: e.target.value })}>
            {levels.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <button type="button" onClick={() => remove(i)} className="btn-ghost !px-2 text-red-500">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      <button type="button" onClick={add} className="btn-secondary w-full sm:w-auto">
        <Plus size={16} /> {addLabel}
      </button>
    </div>
  );
}
