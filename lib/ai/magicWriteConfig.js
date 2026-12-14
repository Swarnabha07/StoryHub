/**
 * Magic Write configuration.
 * Keeps generation settings, validation limits, and AI output structure
 * in one place so other Magic Write modules can reuse them.
 */

// Request validation limits
export const MAGIC_WRITE_LIMITS = {
  MAX_PROMPT_LENGTH: 2000,
  MAX_TITLE_LENGTH: 120,
  MAX_CONTENT_LENGTH: 30000,
};

// Gemini generation settings
export const MAGIC_WRITE_GENERATION = {
  TEMPERATURE: 0.7,
  MAX_OUTPUT_TOKENS: 4096,
};

// Expected structured response from Gemini
export const MAGIC_WRITE_RESPONSE_SCHEMA = {
  type: "object",
  properties: {
    title: {
      type: "string",
    },
    content: {
      type: "string",
    },
  },
  required: ["title", "content"],
};

// Rate-limiting defaults
export const MAGIC_WRITE_RATE_LIMIT = {
  MAX_REQUESTS: 5,
  WINDOW_SECONDS: 10 * 60,
};
