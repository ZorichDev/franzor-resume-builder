import RepeatableList from "./RepeatableList";

export function CertificatesSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={{ name: "", issuer: "", date: "" }}
      addLabel="Add Certificate"
      renderItem={(item, update) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input className="input" placeholder="Certificate Name" value={item.name} onChange={(e) => update({ name: e.target.value })} />
          <input className="input" placeholder="Issuer" value={item.issuer} onChange={(e) => update({ issuer: e.target.value })} />
          <input className="input" placeholder="Date" value={item.date} onChange={(e) => update({ date: e.target.value })} />
        </div>
      )}
    />
  );
}

export function AwardsSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={{ name: "", issuer: "", date: "" }}
      addLabel="Add Award"
      renderItem={(item, update) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input className="input" placeholder="Award Name" value={item.name} onChange={(e) => update({ name: e.target.value })} />
          <input className="input" placeholder="Issuer" value={item.issuer} onChange={(e) => update({ issuer: e.target.value })} />
          <input className="input" placeholder="Date" value={item.date} onChange={(e) => update({ date: e.target.value })} />
        </div>
      )}
    />
  );
}

export function ReferencesSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={{ name: "", relation: "", contact: "" }}
      addLabel="Add Reference"
      renderItem={(item, update) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input className="input" placeholder="Name" value={item.name} onChange={(e) => update({ name: e.target.value })} />
          <input className="input" placeholder="Relation / Title" value={item.relation} onChange={(e) => update({ relation: e.target.value })} />
          <input className="input" placeholder="Contact (email/phone)" value={item.contact} onChange={(e) => update({ contact: e.target.value })} />
        </div>
      )}
    />
  );
}

export function SocialLinksSection({ items = [], onChange }) {
  return (
    <RepeatableList
      items={items}
      onChange={onChange}
      emptyItem={{ platform: "GitHub", url: "" }}
      addLabel="Add Link"
      renderItem={(item, update) => (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select className="input" value={item.platform} onChange={(e) => update({ platform: e.target.value })}>
            {["GitHub", "LinkedIn", "Portfolio", "Behance", "Dribbble", "Twitter/X", "Other"].map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <input className="input sm:col-span-2" placeholder="https://..." value={item.url} onChange={(e) => update({ url: e.target.value })} />
        </div>
      )}
    />
  );
}
