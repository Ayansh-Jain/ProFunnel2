import React from "react";
import "./session.css";
import { CheckCircle2, TrendingUp, BarChart2, Settings, Map } from "lucide-react";

const Session = () => {
  return (
    <section className="strategy-session">
      <h2 className="title">
        🎁 Inside Your <span>Free 1-on-1</span> Strategy Session
      </h2>
      <p className="subtitle">
        Discover key insights, uncover opportunities, and get a roadmap built for your success.
      </p>

      <div className="cards">
        <div className="card animate-up">
          <div className="icon green">
            <TrendingUp />
          </div>
          <h3>Analyze Your Current Business</h3>
          <p>We evaluate your online business setup and performance metrics.</p>
          <CheckCircle2 className="checkmark" />
        </div>

        <div className="card animate-up">
          <div className="icon blue">
            <BarChart2 />
          </div>
          <h3>Identify Gaps & Opportunities</h3>
          <p>Pinpoint marketing and sales areas that need optimization.</p>
          <CheckCircle2 className="checkmark" />
        </div>

        <div className="card animate-up">
          <div className="icon pink">
            <Settings />
          </div>
          <h3>Recommend A Perfect Plan</h3>
          <p>We suggest tools, teams, or strategies tailored to your needs.</p>
          <CheckCircle2 className="checkmark" />
        </div>

        <div className="card animate-up">
          <div className="icon purple">
            <Map />
          </div>
          <h3>Customized Growth Roadmap</h3>
          <p>Get a personalized 90-day step-by-step growth roadmap.</p>
          <CheckCircle2 className="checkmark" />
        </div>
      </div>

      <button className="cta-button">
        📞 Book Your Free 1-on-1 Consultation Now — <span>Limited to 10 Founders Only!</span>
      </button>
    </section>
  );
};

export default Session;
