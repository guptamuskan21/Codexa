
import {
  Sparkles,
  Terminal,
  Languages,
  Zap,
  ArrowUpRight
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    number: "01",
    title: "AI Code Translation",
    description:
      "Transform your code into another programming language while preserving its original logic.",
    color: "purple",
  },
  {
    icon: Terminal,
    number: "02",
    title: "Online Compiler",
    description:
      "Compile and execute your programs online without installing separate compilers.",
    color: "blue",
  },
  {
    icon: Languages,
    number: "03",
    title: "Multiple Languages",
    description:
      "Work with C, Python and Java through one unified coding environment.",
    color: "pink",
  },
  {
    icon: Zap,
    number: "04",
    title: "Instant Results",
    description:
      "View execution output, compilation errors and runtime feedback in one place.",
    color: "cyan",
  },
];

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-badge">
            <Sparkles size={14} />
            WHAT MAKES CODEXA DIFFERENT
          </span>

          <h2>
            Everything you need to
            <br />
            <span className="gradient-text">
              code without limits.
            </span>
          </h2>

          <p>
            Stop worrying about programming language barriers.
            Focus on your logic while Codexa handles the translation.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className={`feature-card ${feature.color}`}
                key={feature.number}
              >
                <div className="feature-card-top">
                  <div className="feature-icon">
                    <Icon size={23} />
                  </div>

                  <span className="feature-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="feature-arrow">
                  <ArrowUpRight size={19} />
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
