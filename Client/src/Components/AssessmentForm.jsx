import { useState } from "react";
import { User, Smartphone, Moon, HeartPulse, Loader2, RotateCcw } from "lucide-react";
import FormSection from "./FormSection";

const COUNTRIES = [
  "Australia","Bangladesh","Brazil","Canada","China","Egypt","France","Germany",
  "India","Indonesia","Italy","Japan","Kenya","Malaysia","Mexico","Nepal",
  "Netherlands","Nigeria","Pakistan","Philippines","Russia","Saudi Arabia",
  "Singapore","South Africa","South Korea","Spain","Sri Lanka","Thailand",
  "Turkey","UAE","UK","USA","Vietnam",
];
const GENDERS = ["Male", "Female"];
const LEVELS = ["High School", "Undergraduate", "Graduate"];
const PLATFORMS = [
  "Facebook","LinkedIn","Instagram","Snapchat","Twitter","YouTube",
  "TikTok","LINE","KakaoTalk","VKontakte","WhatsApp","WeChat",
];
const PURPOSES = ["Networking", "Education", "Entertainment", "News"];
const STRESS = ["Low", "Medium", "High", "Very High"];

const INITIAL = {
  Age: "", Gender: "", Country: "", Academic_Level: "",
  Most_Used_Platform: "", Purpose_Of_Use: "",
  Avg_Daily_Usage_Hours: "", Daily_Unlocks: "",
  Study_Hours: "", Physical_Activity_Hours: "", Sleep_Hours_Per_Night: "",
  Stress_Level: "",
};

const NUMERIC_RULES = {
  Age: { min: 10, max: 100, int: true },
  Avg_Daily_Usage_Hours: { min: 0, max: 24 },
  Daily_Unlocks: { min: 0, int: true },
  Study_Hours: { min: 0, max: 24 },
  Physical_Activity_Hours: { min: 0, max: 24 },
  Sleep_Hours_Per_Night: { min: 0, max: 24 },
};

function validate(v) {
  const e = {};
  ["Gender", "Country", "Academic_Level", "Most_Used_Platform", "Purpose_Of_Use", "Stress_Level"]
    .forEach((k) => { if (!String(v[k]).trim()) e[k] = "This field is required."; });

  Object.entries(NUMERIC_RULES).forEach(([k, r]) => {
    if (v[k] === "") { e[k] = "This field is required."; return; }
    const n = Number(v[k]);
    if (Number.isNaN(n)) e[k] = "Enter a valid number.";
    else if (r.int && !Number.isInteger(n)) e[k] = "Enter a whole number.";
    else if (n < r.min || (r.max !== undefined && n > r.max))
      e[k] = r.max !== undefined ? `Must be between ${r.min} and ${r.max}.` : `Must be ${r.min} or more.`;
  });
  return e;
}

function Field({ label, helper, error, full, children }) {
  return (
    <div className={`field ${full ? "field-full" : ""} ${error ? "has-error" : ""}`}>
      <label className="field-label">{label}</label>
      {children}
      {helper && !error && <p className="field-helper">{helper}</p>}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}

function Segmented({ options, value, onChange }) {
  return (
    <div className="segmented" role="radiogroup">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          className={`segment ${value === o ? "active" : ""}`}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export default function AssessmentForm({ onSubmit, loading, apiError }) {
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});

  const set = (key, val) => {
    setValues((p) => ({ ...p, [key]: val }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const num = (key, props = {}) => (
    <input
      className="input"
      type="number"
      inputMode="decimal"
      value={values[key]}
      onChange={(e) => set(key, e.target.value)}
      {...props}
    />
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    onSubmit({
      Age: Number(values.Age),
      Gender: values.Gender,
      Country: values.Country.trim(),
      Academic_Level: values.Academic_Level,
      Most_Used_Platform: values.Most_Used_Platform,
      Purpose_Of_Use: values.Purpose_Of_Use,
      Avg_Daily_Usage_Hours: Number(values.Avg_Daily_Usage_Hours),
      Daily_Unlocks: Number(values.Daily_Unlocks),
      Study_Hours: Number(values.Study_Hours),
      Physical_Activity_Hours: Number(values.Physical_Activity_Hours),
      Sleep_Hours_Per_Night: Number(values.Sleep_Hours_Per_Night),
      Stress_Level: values.Stress_Level,
    });
  };

  const handleReset = () => { setValues(INITIAL); setErrors({}); };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <FormSection icon={User} title="Personal Information">
          <Field label="Age" error={errors.Age}>
            {num("Age", { min: 10, max: 100, step: 1, placeholder: "e.g. 21" })}
          </Field>
          <Field label="Gender" error={errors.Gender}>
            <Segmented options={GENDERS} value={values.Gender} onChange={(v) => set("Gender", v)} />
          </Field>
          <Field label="Country" error={errors.Country}>
            <input
              className="input"
              list="countries"
              placeholder="Start typing…"
              value={values.Country}
              onChange={(e) => set("Country", e.target.value)}
            />
            <datalist id="countries">
              {COUNTRIES.map((c) => <option key={c} value={c} />)}
            </datalist>
          </Field>
          <Field label="Academic Level" error={errors.Academic_Level} full>
            <Segmented options={LEVELS} value={values.Academic_Level} onChange={(v) => set("Academic_Level", v)} />
          </Field>
        </FormSection>

        <FormSection icon={Smartphone} title="Digital Behaviour">
          <Field label="Most Used Platform" error={errors.Most_Used_Platform}>
            <select
              className="input"
              value={values.Most_Used_Platform}
              onChange={(e) => set("Most_Used_Platform", e.target.value)}
            >
              <option value="">Select a platform</option>
              {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
          <Field label="Purpose of Use" error={errors.Purpose_Of_Use}>
            <select
              className="input"
              value={values.Purpose_Of_Use}
              onChange={(e) => set("Purpose_Of_Use", e.target.value)}
            >
              <option value="">Select a purpose</option>
              {PURPOSES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
          <Field label="Average Daily Usage (hours)" error={errors.Avg_Daily_Usage_Hours}>
            {num("Avg_Daily_Usage_Hours", { min: 0, max: 24, step: 0.1, placeholder: "e.g. 5.5" })}
          </Field>
          <Field
            label="Daily Unlocks"
            error={errors.Daily_Unlocks}
            helper="How many times you unlock your phone in a typical day. Most phones show this in their screen-time stats."
          >
            {num("Daily_Unlocks", { min: 0, step: 1, placeholder: "e.g. 80" })}
          </Field>
        </FormSection>

        <FormSection icon={Moon} title="Lifestyle Habits">
          <Field label="Study Hours" error={errors.Study_Hours}>
            {num("Study_Hours", { min: 0, max: 24, step: 0.5, placeholder: "e.g. 4" })}
          </Field>
          <Field label="Physical Activity Hours" error={errors.Physical_Activity_Hours}>
            {num("Physical_Activity_Hours", { min: 0, max: 24, step: 0.5, placeholder: "e.g. 1" })}
          </Field>
          <Field label="Sleep Hours Per Night" error={errors.Sleep_Hours_Per_Night} full>
            {num("Sleep_Hours_Per_Night", { min: 0, max: 24, step: 0.5, placeholder: "e.g. 7" })}
          </Field>
        </FormSection>

        <FormSection icon={HeartPulse} title="Mental Wellbeing">
          <Field label="Stress Level" error={errors.Stress_Level} full>
            <Segmented options={STRESS} value={values.Stress_Level} onChange={(v) => set("Stress_Level", v)} />
          </Field>
        </FormSection>
      </div>

      {apiError && <div className="alert" role="alert">{apiError}</div>}

      <div className="actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading && <Loader2 size={18} className="spin" />}
          {loading ? "Analyzing…" : "Analyze My Wellbeing"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleReset} disabled={loading}>
          <RotateCcw size={16} /> Reset Form
        </button>
      </div>
    </form>
  );
}