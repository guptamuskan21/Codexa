
import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { cpp } from "@codemirror/lang-cpp";
import { python } from "@codemirror/lang-python";
import { java } from "@codemirror/lang-java";
import { javascript } from "@codemirror/lang-javascript";
import { oneDark } from "@codemirror/theme-one-dark";

import {
  ArrowRightLeft,
  Play,
  Sparkles,
  Copy,
  Trash2,
  Terminal,
  Code2,
  Check,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

const languageExtensions = {
  C: cpp(),
  "C++": cpp(),
  Python: python(),
  Java: java(),
  JavaScript: javascript(),
};

const starterCode = {
  C: `#include <stdio.h>

int main() {
    printf("Hello, Codexa!");
    return 0;
}`,

  "C++": `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, Codexa!" << endl;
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

  JavaScript: `const a = 20;
const b = 22;
console.log("Sum:", a + b);`,
};

const getFileExtension = (language) => {
  const extensions = {
    C: "c",
    "C++": "cpp",
    Python: "py",
    Java: "java",
    JavaScript: "js",
  };

  return extensions[language] || "txt";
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

  const [translating, setTranslating] = useState(false);
  const [running, setRunning] = useState(false);
  const [debugging, setDebugging] = useState(false);

  const [debugResult, setDebugResult] = useState("");
  const [debugFixedCode, setDebugFixedCode] = useState("");
  const [debugEditor, setDebugEditor] = useState("source");
  const isBusy = translating || running || debugging;

  // Change source language
  const handleSourceLanguage = (language) => {
    setSourceLanguage(language);
    setSourceCode(starterCode[language]);
    setTargetCode("");
    setOutput("Your program output will appear here...");
    setDebugResult("");
    setCopied(false);
    setStatus("Ready");
  };

  // Translate code using Gemini
  const handleTranslate = async () => {
    if (!sourceCode.trim()) {
      setStatus("Enter source code first");
      return;
    }

    if (sourceLanguage === targetLanguage) {
      setStatus("Choose different languages");
      return;
    }

    setTranslating(true);
    setStatus("Translating with Gemini...");
    setTargetCode("");
    setDebugResult("");

    const controller = new AbortController();

    const timeoutId = setTimeout(
      () => controller.abort(),
      60000
    );

    try {
      const response = await fetch(`${API_URL}/translate/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source_code: sourceCode,
          source_language: sourceLanguage,
          target_language: targetLanguage,
        }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Translation failed");
      }

      if (!data.translated_code?.trim()) {
        throw new Error("Gemini returned empty code.");
      }

      setTargetCode(data.translated_code);
      setStatus("Translation completed successfully");

    } catch (error) {
      const message =
        error.name === "AbortError"
          ? "Translation timed out. Please try again."
          : error instanceof TypeError
          ? "Cannot connect to Codexa server. Check your backend."
          : error.message || "Something went wrong. Please try again.";

      setStatus(`Translation failed: ${message}`);
      setTargetCode("");

    } finally {
      clearTimeout(timeoutId);
      setTranslating(false);
    }
  };

  // Execute code using Judge0
  const handleRun = async () => {
    const codeToRun = targetCode.trim() || sourceCode;

    const languageToRun = targetCode.trim()
      ? targetLanguage
      : sourceLanguage;

    if (!codeToRun.trim()) {
      setStatus("Enter code before running");
      return;
    }

    setRunning(true);
    setDebugResult("");
    setStatus("Executing with Judge0...");
    setOutput("Running your program...");

    const controller = new AbortController();

    const timeoutId = setTimeout(
      () => controller.abort(),
      35000
    );

    try {
      const response = await fetch(`${API_URL}/execute/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source_code: codeToRun,
          language: languageToRun,
        }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Execution failed");
      }

      const result = data.result;

      const outputText = [
        `Status: ${result.status || "Unknown"}`,
        result.stdout ? `\nOutput:\n${result.stdout}` : "",
        result.stderr ? `\nErrors:\n${result.stderr}` : "",
        result.compile_output
          ? `\nCompilation:\n${result.compile_output}`
          : "",
        result.time ? `\nExecution time: ${result.time}s` : "",
        result.memory ? `\nMemory: ${result.memory} KB` : "",
      ]
        .filter(Boolean)
        .join("\n");

      setOutput(
        outputText || "Program executed. No output returned."
      );

      setStatus("Execution completed");

    } catch (error) {
      const message =
        error.name === "AbortError"
          ? "Execution timed out. Please try again."
          : error instanceof TypeError
          ? "Cannot connect to Codexa server. Check your backend."
          : error.message || "Something went wrong. Please try again.";

      setOutput(`Execution Error:\n${message}`);
      setStatus("Execution failed");

    } finally {
      clearTimeout(timeoutId);
      setRunning(false);
    }
  };

  // Debug code using Gemini AI
  const handleDebug = async () => {
    const codeToDebug = targetCode.trim() || sourceCode;

    const languageToDebug = targetCode.trim()
      ? targetLanguage
      : sourceLanguage;

    if (!codeToDebug.trim()) {
      setStatus("Enter code before debugging");
      return;
    }

    if (
      !output ||
      output === "Your program output will appear here..." ||
      output === "Running your program..." ||
      output.includes("Status: Accepted")
    ) {
      setStatus("No execution error found to debug");
      return;
    }

    setDebugging(true);
    setDebugResult("");
    setStatus("Gemini is analyzing your error...");

    const controller = new AbortController();

    const timeoutId = setTimeout(
      () => controller.abort(),
      60000
    );

    try {
      const response = await fetch(`${API_URL}/debug/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source_code: codeToDebug,
          language: languageToDebug,
          error_message: output,
        }),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "AI debugging failed");
      }

      if (!data.debug_result?.trim()) {
        throw new Error("Gemini returned an empty debugging result.");
      }

      const result = data.debug_result;

      const match = result.match(
        /FIXED_CODE:\s*([\s\S]*?)(?=\nCHANGES:|$)/i
      );

      let correctedCode = match ? match[1].trim() : "";

      correctedCode = correctedCode.replace(
        /^```[a-zA-Z0-9_+#.-]*\s*/,
        ""
      ).replace(/\s*```$/, "");

      setDebugResult(result);
      setDebugFixedCode(correctedCode);
      setDebugEditor(targetCode.trim() ? "target" : "source");
      setStatus(
        correctedCode
          ? "AI debugging completed. Review the suggested fix."
          : "AI explanation received, but no usable code fix was found."
      );
    } catch (error) {
      const message =
        error.name === "AbortError"
          ? "AI debugging timed out. Please try again."
          : error instanceof TypeError
          ? "Cannot connect to Codexa server."
          : error.message || "Debugging failed.";

      setStatus(`Debugging failed: ${message}`);

    } finally {
      clearTimeout(timeoutId);
      setDebugging(false);
    }
  };

  // Copy translated code
  const handleCopy = async () => {
    if (!targetCode.trim()) {
      setStatus("No translated code to copy");
      return;
    }

    try {
      await navigator.clipboard.writeText(targetCode);

      setCopied(true);
      setStatus("Code copied successfully");

      setTimeout(() => setCopied(false), 1500);

    } catch {
      setStatus("Unable to copy code");
    }
  };


  const handleApplyFix = () => {
    if (!debugFixedCode) {
      setStatus("No corrected code available");
      return;
    }

    if (debugEditor === "target") {
      setTargetCode(debugFixedCode);
    } else {
      setSourceCode(debugFixedCode);
    }

    setDebugResult("");
    setDebugFixedCode("");
    setOutput("Your program output will appear here...");
    setStatus("AI suggested fix applied. Run your code to verify.");
  };
  // Clear editors
  const handleClear = () => {
    setSourceCode("");
    setTargetCode("");
    setOutput("Your program output will appear here...");
    setDebugResult("");
    setDebugFixedCode("");
    setStatus("Editors cleared");
    setCopied(false);
  };

  // Change target language
  const handleTargetLanguage = (language) => {
    setTargetLanguage(language);
    setTargetCode("");
    setDebugResult("");
    setStatus("Ready");
  };

  return (
    <section className="translator-section" id="translator">
      <div className="section-container">

        <div className="translator-heading">
          <span className="section-badge">
            <Sparkles size={14} />
            CODEXA STUDIO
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
              disabled={isBusy}
            >
              <Trash2 size={15} />
              Clear
            </button>
          </div>

          <div className="editors-grid">

            {/* SOURCE EDITOR */}
            <div className="editor-panel">
              <div className="editor-header">
                <div>
                  <span className="editor-label">SOURCE CODE</span>

                  <select
                    value={sourceLanguage}
                    onChange={(e) =>
                      handleSourceLanguage(e.target.value)
                    }
                    disabled={isBusy}
                  >
                    <option value="C">C</option>
                    <option value="C++">C++</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="JavaScript">JavaScript</option>
                  </select>
                </div>

                <span className="editor-file">
                  source.{getFileExtension(sourceLanguage)}
                </span>
              </div>

              <CodeMirror
                value={sourceCode}
                height="340px"
                theme={oneDark}
                extensions={[languageExtensions[sourceLanguage]]}
                onChange={(value) => {
                  setSourceCode(value);
                  setDebugResult("");
                  setDebugFixedCode("");
                }}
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

            {/* TARGET EDITOR */}
            <div className="editor-panel">
              <div className="editor-header">
                <div>
                  <span className="editor-label">TARGET LANGUAGE</span>

                  <select
                    value={targetLanguage}
                    onChange={(e) =>
                      handleTargetLanguage(e.target.value)
                    }
                    disabled={isBusy}
                  >
                    <option value="C">C</option>
                    <option value="C++">C++</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="JavaScript">JavaScript</option>
                  </select>
                </div>

                <span className="editor-file">
                  output.{getFileExtension(targetLanguage)}
                </span>
              </div>

              <CodeMirror
                value={targetCode}
                height="340px"
                theme={oneDark}
                extensions={[languageExtensions[targetLanguage]]}
                onChange={(value) => {
                  setTargetCode(value);
                  setDebugResult("");
                }}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: true,
                  highlightActiveLine: true,
                }}
              />
            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="translator-actions">

            <button
              className="translate-button"
              onClick={handleTranslate}
              disabled={isBusy}
            >
              <Sparkles size={17} />
              {translating ? "Translating..." : "Translate Code"}
            </button>

            <button
              className="run-button"
              onClick={handleRun}
              disabled={isBusy}
            >
              <Play size={16} fill="currentColor" />
              {running ? "Running..." : "Run Code"}
            </button>

            <button
              className="debug-button"
              onClick={handleDebug}
              disabled={isBusy}
            >
              <Sparkles size={16} />
              {debugging ? "Analyzing..." : "Fix with AI"}
            </button>

            <button
              className="copy-button"
              onClick={handleCopy}
              disabled={isBusy}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied" : "Copy Output Code"}
            </button>

          </div>

          {/* TERMINAL OUTPUT */}
          <div className="output-panel">
            <div className="output-header">
              <div>
                <Terminal size={17} />
                <span>TERMINAL OUTPUT</span>
              </div>

              <span className="terminal-ready">● JUDGE0</span>
            </div>

            <pre>{output}</pre>
          </div>

          {/* AI DEBUGGER RESULT */}
          {debugResult && (
            <div className="debug-result-panel">
              <div className="debug-result-header">
                <Sparkles size={18} />
                <span>CODEXA AI DEBUGGER</span>
              </div>

              <pre className="debug-result-content">
                {debugResult}
              </pre>
              {debugFixedCode && (
                <button
                  className="apply-fix-button"
                  onClick={handleApplyFix}
                  disabled={isBusy}
                >
                  <Check size={16} />
                  Apply Fix
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
