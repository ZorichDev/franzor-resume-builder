import RepeatableList from "./RepeatableList";
import AiTextTools from "../AiTextTools";

const empty = { name: "", link: "", description: "" };

export default function ProjectsSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={empty}
      addLabel="Add Project"
      renderItem={(item, update) => (
        <div className="space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input className="input" placeholder="Project Name" value={item.name} onChange={(e) => update({ name: e.target.value })} />
            <input className="input" placeholder="Link (GitHub / Live URL)" value={item.link} onChange={(e) => update({ link: e.target.value })} />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="label !mb-0">Description</label>
              <AiTextTools text={item.description} onResult={(r) => update({ description: r })} />
            </div>
            <textarea className="input min-h-[80px]" placeholder="What did you build and what was the impact?" value={item.description} onChange={(e) => update({ description: e.target.value })} />
          </div>
        </div>
      )}
    />
  );
}
