import { Link } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  return (
    <div className="landing-wrapper">

      {/* BACKGROUND GLOW CIRCLES */}
      <div className="circle-bg circle-bg-1"></div>
      <div className="circle-bg circle-bg-2"></div>

      <div className="landing-content fade-in-up">

        {/* ANIMATED LOGO */}
        <div className="brand-logo">
          <div className="logo-shine"></div>
          <h1 className="logo-text">Spendly</h1>
        </div>

        {/* TITLE */}
        <h2 className="landing-title fade-in-up delay-1">
          Smart Budgeting Made Beautiful
        </h2>

        {/* SUBTITLE */}
        <p className="landing-subtitle fade-in-up delay-2">
          Track expenses, set smart goals, and stay fully in control of your finances.
        </p>

        {/* BUTTONS */}
        <div className="landing-buttons fade-in-up delay-3">
          <Link to="/login" className="btn-primary">Log In</Link>
          <Link to="/register" className="btn-secondary">Create Account</Link>
        </div>

      </div>
    </div>
  );
}
