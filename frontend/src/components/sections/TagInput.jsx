import { useState } from "react";
import { X } from "lucide-react";

export default function TagInput({ items = [], onChange, placeholder = "Type and press Enter" }) {
  const [value, setValue] = useState("");

  const addTag = () => {
    const v = value.trim();
    if (v && !items.includes(v)) onChange([...items, v]);
    setValue("");
  };

  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-2">
        {items.map((tag, i) => (
          <span key={i} className="flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
            {tag}
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))}>
              <X size={12} />
            </button>
          </span>
        ))}
      </div>
      <input
        className="input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addTag();
          }
        }}
        onBlur={addTag}
      />
    </div>
  );
}
