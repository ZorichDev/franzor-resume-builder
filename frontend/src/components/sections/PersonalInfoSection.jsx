import AiTextTools from "../AiTextTools";

export default function PersonalInfoSection({ data, onChange }) {
  const update = (field, value) => onChange({ ...data, [field]: value });

  const fields = [
    { key: "fullName", label: "Full Name", placeholder: "Francis Chinazor" },
    { key: "jobTitle", label: "Job Title", placeholder: "Full-Stack Developer" },
    { key: "email", label: "Email", placeholder: "you@example.com" },
    { key: "phone", label: "Phone", placeholder: "+234 800 000 0000" },
    { key: "location", label: "Location", placeholder: "Lagos, Nigeria" },
    { key: "website", label: "Website / Portfolio", placeholder: "https://franzor.dev" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="label">{f.label}</label>
            <input
              className="input"
              placeholder={f.placeholder}
              value={data[f.key] || ""}
              onChange={(e) => update(f.key, e.target.value)}
            />
          </div>
        ))}
      </div>
      <div>
        <div className="mb-1 flex items-center justify-between">
          <label className="label !mb-0">Professional Summary</label>
          <AiTextTools text={data.summary} onResult={(r) => update("summary", r)} />
        </div>
        <textarea
          className="input min-h-[110px]"
          placeholder="Built websites."
          value={data.summary || ""}
          onChange={(e) => update("summary", e.target.value)}
        />
      </div>
    </div>
  );
}
