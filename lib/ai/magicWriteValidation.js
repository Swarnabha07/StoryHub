import { MAGIC_WRITE_LIMITS } from "./magicWriteConfig.js";

/**
 * Validates incoming Magic Write API requests.
 *
 * Currently supports only the "generate" action
 * in "create" mode.
 */
export function validateMagicWriteRequest(body) {
  // Ensure the request body is a valid object.
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      success: false,
      error: "Invalid request body.",
    };
  }

  const { action, prompt, context } = body;

  // Validate the requested action.
  if (action !== "generate") {
    return {
      success: false,
      error: "Unsupported Magic Write action.",
    };
  }

  // Validate the operation mode.
  if (!context || context.mode !== "create") {
    return {
      success: false,
      error: "Magic Write currently supports create mode only.",
    };
  }

  // Validate prompt type.
  if (typeof prompt !== "string" || !prompt.trim()) {
    return {
      success: false,
      error: "A valid prompt is required.",
    };
  }

  // Validate prompt length.
  const trimmedPrompt = prompt.trim();

  if (trimmedPrompt.length > MAGIC_WRITE_LIMITS.MAX_PROMPT_LENGTH) {
    return {
      success: false,
      error: `Prompt cannot exceed ${MAGIC_WRITE_LIMITS.MAX_PROMPT_LENGTH} characters.`,
    };
  }

  // Return normalized, validated request data.
  return {
    success: true,
    data: {
      action,
      prompt: trimmedPrompt,
      context: {
        mode: "create",
      },
    },
  };
}
