
import os
import requests
from dotenv import load_dotenv

load_dotenv()

JUDGE0_URL = os.getenv(
    "JUDGE0_API_URL",
    "https://ce.judge0.com"
)

LANGUAGE_IDS = {
    "C": 50,
    "C++": 54,
    "Java": 62,
    "Python": 71,
    "JavaScript": 102,
}


def execute_code(source_code, language):
    language_id = LANGUAGE_IDS.get(language)

    if language_id is None:
        raise ValueError(f"Unsupported language: {language}")

    response = requests.post(
        f"{JUDGE0_URL}/submissions",
        params={"base64_encoded": "false", "wait": "true"},
        json={
            "source_code": source_code,
            "language_id": language_id,
        },
        timeout=30,
    )

    response.raise_for_status()
    result = response.json()

    return {
        "stdout": result.get("stdout"),
        "stderr": result.get("stderr"),
        "compile_output": result.get("compile_output"),
        "status": result.get("status", {}).get("description"),
        "time": result.get("time"),
        "memory": result.get("memory"),
    }

