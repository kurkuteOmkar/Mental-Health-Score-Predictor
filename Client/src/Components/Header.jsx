import { Brain } from "lucide-react";

export default function Header() {
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-logo"><Brain size={20} /></span>
        <span className="brand-name">MindTrack</span>
      </div>
      <h1 className="header-title">Understand Your Digital Wellbeing</h1>
      <p className="header-sub">
        Discover how your daily habits and digital behaviour relate to your mental wellbeing.
      </p>
    </header>
  );
}