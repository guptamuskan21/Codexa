import {
  ArrowRight,
  Code2,
  Sparkles,
  Zap,
  Cloud
} from "lucide-react";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <Sparkles size={15} />
            AI-Powered Code Translator & Compiler
          </div>

          <h1>
            Meet <span className="gradient-text">Codexa.</span>
            <br />
            Code without
            <br />
            language barriers.
          </h1>

          <p className="hero-description">
            Write code in a language you know. Translate it into
            another programming language using AI, then compile
            and run it online — all in one place.
          </p>

          <div className="hero-buttons">
            <a href="#translator" className="primary-button">
              <Code2 size={19} />
              Try Codexa
              <ArrowRight size={18} />
            </a>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              <Code2 size={19} />
              View on GitHub
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <Code2 size={22} />
              <div>
                <strong>3+</strong>
                <span>Languages</span>
              </div>
            </div>

            <div className="hero-stat">
              <Zap size={22} />
              <div>
                <strong>AI Powered</strong>
                <span>Translation</span>
              </div>
            </div>

            <div className="hero-stat">
              <Cloud size={22} />
              <div>
                <strong>Online</strong>
                <span>Code Execution</span>
              </div>
            </div>
          </div>

        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="floating-card card-c">
            <span>C</span>
          </div>

          <div className="floating-card card-python">
            <span>Py</span>
          </div>

          <div className="floating-card card-java">
            <span>J</span>
          </div>

          <div className="hero-code-window">
            <div className="window-header">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>codexa.ai / translator</span>
            </div>

            <div className="window-code">
              <div><span className="line-number">01</span> <span className="code-purple">int</span> main() {"{"}</div>
              <div><span className="line-number">02</span> &nbsp; <span className="code-blue">printf</span>(<span className="code-green">"Hello World"</span>);</div>
              <div><span className="line-number">03</span> &nbsp; <span className="code-purple">return</span> <span className="code-yellow">0</span>;</div>
              <div><span className="line-number">04</span> {"}"}</div>
              <div className="code-cursor"></div>
            </div>

            <div className="window-footer">
              <span className="status-dot"></span>
              Ready to translate
            </div>
          </div>

          <div className="visual-bottom-glow"></div>
        </div>

      </div>
    </section>
  );
}
