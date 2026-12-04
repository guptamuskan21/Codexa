
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.db import connection, DatabaseError
from .gemini_service import translate_code, debug_code
from .judge0_service import execute_code


SUPPORTED_LANGUAGES = ["C", "C++", "Python", "Java", "JavaScript"]


# Health Check API
@api_view(["GET"])
def health_check(request):
    try:
        connection.ensure_connection()
        database_status = "Connected"
        success = True
        response_status = 200

    except DatabaseError:
        database_status = "Unavailable"
        success = False
        response_status = 503

    return Response({
        "success": success,
        "message": "Codexa API is running!",
        "project": "Codexa",
        "database": database_status
    }, status=response_status)

# Code Translation API
@api_view(["POST"])
def translate_code_view(request):
    source_code = request.data.get("source_code", "")
    source_language = request.data.get("source_language", "")
    target_language = request.data.get("target_language", "")

    if not isinstance(source_code, str) or not source_code.strip():
        return Response(
            {"success": False, "error": "Please enter source code."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not isinstance(source_language, str) or not isinstance(target_language, str):
        return Response(
            {"success": False, "error": "Invalid language selection."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if source_language not in SUPPORTED_LANGUAGES or target_language not in SUPPORTED_LANGUAGES:
        return Response(
            {"success": False, "error": "Select a supported programming language."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if source_language == target_language:
        return Response(
            {"success": False, "error": "Choose two different languages."},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        translated_code = translate_code(
            source_code,
            source_language,
            target_language
        )

        if not translated_code or not translated_code.strip():
            return Response(
                {"success": False, "error": "Translation returned empty code."},
                status=status.HTTP_502_BAD_GATEWAY
            )

        return Response({
            "success": True,
            "translated_code": translated_code
        })

    except Exception as error:
        print(f"Translation error: {error}")

        return Response(
            {
                "success": False,
                "error": "Translation service is temporarily unavailable."
            },
            status=status.HTTP_502_BAD_GATEWAY
        )


# Code Execution API
@api_view(["POST"])
def execute_code_view(request):
    source_code = request.data.get("source_code", "")
    language = request.data.get("language", "")

    if not isinstance(source_code, str) or not source_code.strip():
        return Response(
            {"success": False, "error": "Please enter code before running."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not isinstance(language, str) or language not in SUPPORTED_LANGUAGES:
        return Response(
            {"success": False, "error": "Select a supported programming language."},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        result = execute_code(source_code, language)

        return Response({
            "success": True,
            "result": result
        })

    except ValueError as error:
        return Response(
            {"success": False, "error": str(error)},
            status=status.HTTP_400_BAD_REQUEST
        )

    except Exception as error:
        print(f"Execution error: {error}")

        return Response(
            {
                "success": False,
                "error": "Code execution service is temporarily unavailable."
            },
            status=status.HTTP_502_BAD_GATEWAY
        )


# AI Code Debugging API
@api_view(["POST"])
def debug_code_view(request):
    source_code = request.data.get("source_code", "")
    language = request.data.get("language", "")
    error_message = request.data.get("error_message", "")

    if not isinstance(source_code, str) or not source_code.strip():
        return Response(
            {"success": False, "error": "Please provide source code."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not isinstance(language, str) or language not in SUPPORTED_LANGUAGES:
        return Response(
            {"success": False, "error": "Select a supported programming language."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not isinstance(error_message, str) or not error_message.strip():
        return Response(
            {"success": False, "error": "Please provide an error message."},
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        result = debug_code(
            source_code,
            language,
            error_message
        )

        return Response({
            "success": True,
            "debug_result": result
        })

    except Exception as error:
        print(f"Debugging error: {error}")

        return Response(
            {
                "success": False,
                "error": "Unable to debug code right now. Please try again."
            },
            status=status.HTTP_502_BAD_GATEWAY
        )
