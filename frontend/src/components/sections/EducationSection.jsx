import RepeatableList from "./RepeatableList";

const empty = { school: "", degree: "", field: "", startDate: "", endDate: "", description: "" };

export default function EducationSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={empty}
      addLabel="Add Education"
      renderItem={(item, update) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input className="input" placeholder="School / University" value={item.school} onChange={(e) => update({ school: e.target.value })} />
          <input className="input" placeholder="Degree (e.g. B.Sc.)" value={item.degree} onChange={(e) => update({ degree: e.target.value })} />
          <input className="input" placeholder="Field of Study" value={item.field} onChange={(e) => update({ field: e.target.value })} />
          <div className="flex gap-2">
            <input className="input" placeholder="Start Year" value={item.startDate} onChange={(e) => update({ startDate: e.target.value })} />
            <input className="input" placeholder="End Year" value={item.endDate} onChange={(e) => update({ endDate: e.target.value })} />
          </div>
          <textarea className="input sm:col-span-2" placeholder="Notes (optional)" value={item.description} onChange={(e) => update({ description: e.target.value })} />
        </div>
      )}
    />
  );
}
