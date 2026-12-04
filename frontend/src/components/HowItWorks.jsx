
import {
  Code2,
  Languages,
  Sparkles,
  Terminal,
  ArrowDown,
  CheckCircle2
} from "lucide-react";

const steps = [
  {
    icon: Code2,
    number: "01",
    title: "Write Your Code",
    description:
      "Enter or paste your original program in the language you already know.",
  },
  {
    icon: Languages,
    number: "02",
    title: "Choose a Language",
    description:
      "Select the programming language you want your code converted into.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Translate with AI",
    description:
      "Let Gemini AI transform your code while preserving its original logic.",
  },
  {
    icon: Terminal,
    number: "04",
    title: "Run Your Program",
    description:
      "Execute your translated code and view the output or compilation errors.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how-section" id="how-it-works">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-badge">
            <Sparkles size={14} />
            SIMPLE WORKFLOW
          </span>

          <h2>
            From one language
            <br />
            <span className="gradient-text">to another in seconds.</span>
          </h2>

          <p>
            No need to learn another programming language
            just to understand or use its code.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="step-card" key={step.number}>

                <div className="step-top">
                  <div className="step-icon">
                    <Icon size={25} />
                  </div>

                  <span>{step.number}</span>
                </div>

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                {index !== steps.length - 1 && (
                  <div className="step-arrow">
                    <ArrowDown size={17} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="workflow-note">
          <CheckCircle2 size={19} />
          <span>
            One familiar language is all you need to get started.
          </span>
        </div>

      </div>
    </section>
  );
}
