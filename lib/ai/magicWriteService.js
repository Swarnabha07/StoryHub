import {
  MAGIC_WRITE_GENERATION,
  MAGIC_WRITE_LIMITS,
  MAGIC_WRITE_RESPONSE_SCHEMA,
} from "./magicWriteConfig.js";

import {
  MAGIC_WRITE_SYSTEM_PROMPT,
  buildMagicWritePrompt,
} from "./magicWritePrompts.js";

import { generateGeminiJson } from "./providers/geminiProvider.js";

import { sanitizePostHtml } from "../security/sanitizeHtml.js";
import { sanitizePlainText } from "../security/sanitizePlainText.js";
import { generateExcerpt } from "../posts/generateExcerpt.js";

/**
 * Generates a new article using Gemini.
 *
 * The generated title and HTML content are sanitized
 * before being returned to the API route.
 */
export async function generateMagicWrite({ prompt }) {
  if (typeof prompt !== "string" || !prompt.trim()) {
    throw new Error("A valid prompt is required.");
  }

  // Build the user prompt.
  const userPrompt = buildMagicWritePrompt({
    prompt: prompt.trim(),
  });

  // Generate structured article data using Gemini.
  const generated = await generateGeminiJson({
    prompt: userPrompt,
    systemInstruction: MAGIC_WRITE_SYSTEM_PROMPT,
    schema: MAGIC_WRITE_RESPONSE_SCHEMA,
    temperature: MAGIC_WRITE_GENERATION.TEMPERATURE,
    maxOutputTokens: MAGIC_WRITE_GENERATION.MAX_OUTPUT_TOKENS,
  });

  // Ensure Gemini returned the expected structure.
  if (
    !generated ||
    typeof generated !== "object" ||
    typeof generated.title !== "string" ||
    typeof generated.content !== "string"
  ) {
    throw new Error("Gemini returned an invalid article structure.");
  }

  // Sanitize the generated title.
  const title = sanitizePlainText(generated.title).trim();

  if (!title) {
    throw new Error("Gemini generated an empty article title.");
  }

  if (title.length > MAGIC_WRITE_LIMITS.MAX_TITLE_LENGTH) {
    throw new Error("Generated article title exceeds the allowed length.");
  }

  // Sanitize generated HTML before further processing.
  const content = sanitizePostHtml(generated.content).trim();

  if (!content) {
    throw new Error("Gemini generated empty article content.");
  }

  if (content.length > MAGIC_WRITE_LIMITS.MAX_CONTENT_LENGTH) {
    throw new Error("Generated article content exceeds the allowed length.");
  }

  // Reuse StoryHub's existing excerpt-generation utility.
  const excerpt = generateExcerpt(content);

  return {
    title,
    excerpt,
    content,
  };
}
