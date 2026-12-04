
import os
import re

from google import genai
from google.genai import types
from google.genai import errors


def clean_generated_code(code):
    """Remove Markdown fences and surrounding whitespace."""

    code = code.strip()

    code = re.sub(
        r"^```[a-zA-Z0-9_+#.-]*\s*",
        "",
        code
    )

    code = re.sub(r"\s*```$", "", code)

    return code.strip()


def translate_code(source_code, source_language, target_language):
    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

    if not api_key:
        raise ValueError("Gemini API key is not configured.")

    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(
            timeout=45000,
            retry_options=types.HttpRetryOptions(
                attempts=2,
                initial_delay=1.0,
                max_delay=2.0,
                jitter=0.5,
                http_status_codes=[408, 429, 500, 502, 503, 504],
            ),
        ),
    )

    prompt = f"""
You are a professional compiler engineer and programming
language translation expert.

TASK:
Translate the supplied {source_language} program into
{target_language}.

STRICT RULES:

1. Preserve the original program's logic, calculations,
   functionality and expected output.

2. Generate complete, valid, executable {target_language}
   source code.

3. Generate exactly ONE program entry point.

4. Never create duplicate main functions or duplicate
   entry-point functions.

5. Do not recursively call the program entry point.

6. Do not invent unnecessary wrapper functions,
   classes or additional program structures.

7. Use standard syntax and conventions of the target
   programming language.

8. Include all necessary imports and header files.

9. Preserve variable values, data types and operations
   wherever appropriate.

10. Do not omit any important part of the original program.

11. Do not add explanations, comments about the
    translation, or Markdown code fences.

12. Return ONLY the translated source code.

LANGUAGE-SPECIFIC REQUIREMENTS:

C:
- Use standard C syntax.
- Include necessary headers.
- Use exactly one int main(void) or int main().
- Return an appropriate integer exit code.

C++:
- Use standard C++ syntax.
- Include necessary headers.
- Use exactly one int main() function.
- Never use void main().
- Do not create main_entry() or duplicate main() functions.

Python:
- Use valid Python 3 syntax.
- Include necessary imports.
- Use a normal script structure.
- Add a main() function only when useful.
- Use the standard __name__ == "__main__" guard
  when appropriate.

Java:
- Generate a complete Java program.
- Use exactly one public class named Main.
- Include exactly one valid
  public static void main(String[] args) entry point.
- Put executable statements inside appropriate methods.

JavaScript:
- Generate valid JavaScript compatible with Node.js.
- Use standard JavaScript syntax (ES6 or newer).
- Preserve variables, calculations, conditions and loops.
- Use console.log() for displaying output.
- Do not use browser-specific APIs such as document or window.
- Generate a complete executable Node.js program.
- Avoid unnecessary functions and wrapper structures.

FINAL CHECK:
Before responding, verify that the generated program
has no duplicate entry points, no missing imports,
and no unnecessary recursive calls.

SOURCE LANGUAGE: {source_language}
TARGET LANGUAGE: {target_language}

SOURCE CODE:
{source_code}
"""

    try:
        response = client.models.generate_content(
            model=model,
            contents=prompt,
        )

        if not response.text:
            raise RuntimeError("Gemini returned an empty response.")

        translated_code = clean_generated_code(response.text)

        if not translated_code:
            raise RuntimeError("Gemini returned empty source code.")

        return translated_code

    except errors.APIError as error:
        if error.code in (429, 503):
            raise RuntimeError(
                "Gemini is temporarily busy. Please try again shortly."
            ) from error

        raise RuntimeError(
            f"Gemini API error ({error.code}): {error.message}"
        ) from error


def debug_code(source_code, language, error_message):
    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")

    if not api_key:
        raise ValueError("Gemini API key is not configured.")

    if not source_code.strip():
        raise ValueError("Source code cannot be empty.")

    if not error_message.strip():
        raise ValueError("Error message cannot be empty.")

    client = genai.Client(
        api_key=api_key,
        http_options=types.HttpOptions(timeout=45000),
    )

    prompt = f"""
You are an expert programming debugger.

Analyze the supplied {language} code and its execution error.

Return your response in exactly this format:

EXPLANATION:
Explain the error in simple English.

FIXED_CODE:
Provide the complete corrected source code.

CHANGES:
Briefly describe what you corrected.

RULES:
- Preserve the original program's intended functionality.
- Fix the actual error, not unrelated code.
- Return valid executable {language} code.
- Do not invent missing requirements.
- If the error cannot be confidently fixed, explain why.
- Do not use Markdown code fences.

SOURCE CODE:
{source_code}

ERROR MESSAGE:
{error_message}
"""

    try:
        response = client.models.generate_content(
            model=model,
            contents=prompt,
        )

        if not response.text:
            raise RuntimeError("Gemini returned an empty response.")

        return response.text.strip()

    except errors.APIError as error:
        if error.code in (429, 503):
            raise RuntimeError(
                "Gemini is temporarily busy. Please try again shortly."
            ) from error

        raise RuntimeError(
            f"Gemini API error ({error.code}): {error.message}"
        ) from error
