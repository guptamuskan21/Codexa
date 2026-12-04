
import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { oneDark } from "@codemirror/theme-one-dark";
import {
  ArrowRightLeft,
  Play,
  Sparkles,
  Copy,
  Trash2,
  Terminal,
  Code2,
  Check
} from "lucide-react";

const languageExtensions = {
  C: cpp(),
  Python: python(),
  Java: java(),
};

const starterCode = {
  C: `#include <stdio.h>

int main() {
    printf("Hello, Codexa!");
    return 0;
}`,
  Python: `def main():
    print("Hello, Codexa!")

if __name__ == "__main__":
    main()`,
  Java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Codexa!");
    }
}`,
};

export default function Translator() {
  const [sourceLanguage, setSourceLanguage] = useState("C");
  const [targetLanguage, setTargetLanguage] = useState("Python");

  const [sourceCode, setSourceCode] = useState(starterCode.C);
  const [targetCode, setTargetCode] = useState("");

  const [output, setOutput] = useState(
    "Your program output will appear here..."
  );

  const [copied, setCopied] = useState(false);

  const [status, setStatus] = useState("Ready");

  const handleSourceLanguage = (language) => {
    setSourceLanguage(language);
    setSourceCode(starterCode[language]);
  };

  const handleCopy = async () => {
    if (!targetCode.trim()) {
      setStatus("No translated code to copy");
      return;
    }

    try {
      await navigator.clipboard.writeText(targetCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setStatus("Unable to copy code");
    }
  };

  const handleClear = () => {
    setSourceCode("");
    setTargetCode("");
    setOutput("Your program output will appear here...");
    setStatus("Editors cleared");
  };

  return (
    <section className="translator-section" id="translator">
      <div className="section-container">

        <div className="translator-heading">
          <span className="section-badge">
            <Sparkles size={14} />
            CODEXA PLAYGROUND
          </span>

          <h2>
            Your code.
            <span className="gradient-text"> Your language.</span>
          </h2>

          <p>
            Write, translate and execute code in one place.
          </p>
        </div>

        <div className="translator-workspace">

          <div className="translator-toolbar">
            <div className="workspace-title">
              <Code2 size={19} />
              <span>Code Editor</span>
              <span className="editor-status">
                <span></span> {status}
              </span>
            </div>

            <button
              className="clear-button"
              onClick={handleClear}
            >
              <Trash2 size={15} />
              Clear
            </button>
          </div>

          <div className="editors-grid">

            <div className="editor-panel">
              <div className="editor-header">
                <div>
                  <span className="editor-label">SOURCE CODE</span>
                  <select
                    value={sourceLanguage}
                    onChange={(e) =>
                      handleSourceLanguage(e.target.value)
                    }
                  >
                    <option value="C">C</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                  </select>
                </div>

                <span className="editor-file">
                  source.{sourceLanguage === "C"
                    ? "c"
                    : sourceLanguage === "Python"
                    ? "py"
                    : "java"}
                </span>
              </div>

              <CodeMirror
                value={sourceCode}
                height="340px"
                theme={oneDark}
                extensions={[languageExtensions[sourceLanguage]]}
                onChange={setSourceCode}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  highlightActiveLine: true,
                  autocompletion: true,
                }}
              />
            </div>

            <div className="translation-arrow">
              <ArrowRightLeft size={22} />
            </div>

            <div className="editor-panel">
              <div className="editor-header">
                <div>
                  <span className="editor-label">TARGET LANGUAGE</span>
                  <select
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                  >
                    <option value="C">C</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                  </select>
                </div>

                <span className="editor-file">
                  output.{targetLanguage === "C"
                    ? "c"
                    : targetLanguage === "Python"
                    ? "py"
                    : "java"}
                </span>
              </div>

              <CodeMirror
                value={targetCode}
                height="340px"
                theme={oneDark}
                extensions={[languageExtensions[targetLanguage]]}
                onChange={setTargetCode}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  highlightActiveLine: true,
                }}
              />
            </div>

          </div>

          <div className="translator-actions">
            <button
              className="translate-button"
              onClick={() =>
                setStatus("AI translation API integration pending")
              }
            >
              <Sparkles size={17} />
              Translate Code
            </button>

            <button
              className="run-button"
              onClick={() =>
                setStatus("Compiler integration pending")
              }
            >
              <Play size={16} fill="currentColor" />
              Run Code
            </button>

            <button
              className="copy-button"
              onClick={handleCopy}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy Output Code"}
            </button>
          </div>

          <div className="output-panel">
            <div className="output-header">
              <div>
                <Terminal size={17} />
                <span>TERMINAL OUTPUT</span>
              </div>
              <span className="terminal-ready">● LOCAL UI</span>
            </div>

            <pre>{output}</pre>
          </div>

        </div>
      </div>
    </section>
  );
}
