import { Link } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  return (
    <div className="landing-container">

      {/* BACKGROUND GRADIENTS */}
      <div className="gradient-bg"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
      <div className="curve curve-1"></div>
      <div className="curve curve-2"></div>

      {/* MAIN CONTENT */}
      <div className="content-wrapper wide fade-in">

        {/* LOGO */}
        <h1 className="logo logo-gradient">
          Spendly
          <div className="logo-underline"></div>
        </h1>

        {/* TITLE */}
        <h2 className="title fade-in delay-1">
          Your Money, Organized Beautifully.
        </h2>

        {/* SUBTITLE */}
        <p className="subtitle fade-in delay-2">
          Track your spending, plan smarter budgets, and reach financial goals 
          with ease. Spendly makes money management simple, modern, and truly delightful.
        </p>

        {/* BUTTONS */}
        <div className="button-group fade-in delay-3">
          <Link to="/login" className="btn primary-btn">Log In</Link>
          <Link to="/register" className="btn secondary-btn">Create Account</Link>
        </div>
      </div>
    </div>
  );
}
