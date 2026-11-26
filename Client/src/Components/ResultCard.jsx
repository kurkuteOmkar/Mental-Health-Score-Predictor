import { Smartphone, Unlock, Moon, BookOpen, Activity, RefreshCw, Info } from "lucide-react";
import StatCard from "./StatCard";
import { SCORE_SCALE_MAX } from "../Services/api";

const R = 54;
const CIRC = 2 * Math.PI * R;

export default function ResultCard({ score, data, onReset }) {
  // The ring is only proportional once SCORE_SCALE_MAX has been verified and set.
  const scaled = typeof SCORE_SCALE_MAX === "number" && SCORE_SCALE_MAX > 0;
  const pct = scaled ? Math.min(Math.max(score / SCORE_SCALE_MAX, 0), 1) : 1;

  return (
    <section className="result">
      <div className="card score-card">
        <p className="eyebrow">Predicted Mental Health Score</p>
        <div className="ring">
          <svg viewBox="0 0 120 120" width="200" height="200">
            <circle cx="60" cy="60" r={R} className="ring-track" />
            <circle
              cx="60"
              cy="60"
              r={R}
              className={`ring-fill ${scaled ? "" : "ring-neutral"}`}
              strokeDasharray={CIRC}
              strokeDashoffset={CIRC * (1 - pct)}
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className="ring-value">{score.toFixed(2)}</div>
        </div>
        {!scaled && (
          <p className="scale-note">
            The scale of this score has not been specified, so the ring is not proportional.
          </p>
        )}
      </div>

      <div className="card summary-card">
        <h2 className="summary-title">Your Submitted Information</h2>
        <div className="stat-grid">
          <StatCard icon={Smartphone} label="Screen Time" value={data.Avg_Daily_Usage_Hours} unit="hrs / day" />
          <StatCard icon={Unlock} label="Daily Unlocks" value={data.Daily_Unlocks} unit="times" />
          <StatCard icon={Moon} label="Sleep Duration" value={data.Sleep_Hours_Per_Night} unit="hrs / night" />
          <StatCard icon={BookOpen} label="Study Hours" value={data.Study_Hours} unit="hrs / day" />
          <StatCard icon={Activity} label="Physical Activity" value={data.Physical_Activity_Hours} unit="hrs / day" />
        </div>
        <p className="disclaimer">
          <Info size={16} />
          <span>
            This assessment provides an experimental machine learning estimate and is not a
            substitute for professional mental healthcare.
          </span>
        </p>
        <button className="btn btn-primary" onClick={onReset}>
          <RefreshCw size={16} /> Take Another Assessment
        </button>
      </div>
    </section>
  );
}