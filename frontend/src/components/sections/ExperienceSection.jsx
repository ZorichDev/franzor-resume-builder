import RepeatableList from "./RepeatableList";
import AiTextTools from "../AiTextTools";

const empty = { company: "", role: "", location: "", startDate: "", endDate: "", current: false, description: "" };

export default function ExperienceSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={empty}
      addLabel="Add Experience"
      renderItem={(item, update) => (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input className="input" placeholder="Role (e.g. Frontend Developer)" value={item.role} onChange={(e) => update({ role: e.target.value })} />
            <input className="input" placeholder="Company" value={item.company} onChange={(e) => update({ company: e.target.value })} />
            <input className="input" placeholder="Location" value={item.location} onChange={(e) => update({ location: e.target.value })} />
            <div className="flex gap-2">
              <input className="input" placeholder="Start (e.g. Jan 2023)" value={item.startDate} onChange={(e) => update({ startDate: e.target.value })} />
              <input className="input" placeholder="End (or Present)" value={item.endDate} disabled={item.current} onChange={(e) => update({ endDate: e.target.value })} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
            <input type="checkbox" checked={item.current} onChange={(e) => update({ current: e.target.checked, endDate: e.target.checked ? "Present" : item.endDate })} />
            I currently work here
          </label>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="label !mb-0">Description</label>
              <AiTextTools text={item.description} onResult={(r) => update({ description: r })} />
            </div>
            <textarea
              className="input min-h-[90px]"
              placeholder="Built websites."
              value={item.description}
              onChange={(e) => update({ description: e.target.value })}
            />
          </div>
        </div>
      )}
    />
  );
}
