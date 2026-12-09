import { GoogleGenAI } from "@google/genai";

let aiClient;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }

  return aiClient;
}

function createProviderError(error) {
  const status = Number(error?.status);

  let message = "Gemini request failed.";

  if (status === 401) {
    message = "Invalid or unauthorized Gemini API key.";
  } else if (status === 403) {
    message =
      "Gemini access denied. Check project verification and API access.";
  } else if (status === 404) {
    message = "Gemini model not found. Check the configured model ID.";
  } else if (status === 429) {
    message =
      "Gemini rate limit or quota reached. Check your AI Studio usage limits.";
  } else if (status >= 500) {
    message = "Gemini service is temporarily unavailable. Try again later.";
  } else if (status === 400) {
    message = "Gemini rejected the request. Check the request configuration.";
  }

  const providerError = new Error(message);
  providerError.status = Number.isFinite(status) ? status : undefined;
  providerError.cause = error;

  return providerError;
}

async function createInteraction({
  prompt,
  systemInstruction,
  responseFormat,
  temperature = 0.7,
  maxOutputTokens = 512,
}) {
  if (typeof prompt !== "string" || !prompt.trim()) {
    throw new Error("A valid prompt is required.");
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  try {
    return await getGeminiClient().interactions.create({
      model,
      input: prompt,
      system_instruction: systemInstruction,
      generation_config: {
        temperature,
        max_output_tokens: maxOutputTokens,
        thinking_level: "low",
      },
      store: false,
      ...(responseFormat ? { response_format: responseFormat } : {}),
    });
  } catch (error) {
    throw createProviderError(error);
  }
}

export async function generateGeminiText({
  prompt,
  systemInstruction = "You are a helpful writing assistant.",
  temperature = 0.7,
  maxOutputTokens = 512,
}) {
  const interaction = await createInteraction({
    prompt,
    systemInstruction,
    temperature,
    maxOutputTokens,
  });

  const output = interaction.output_text?.trim();

  if (!output) {
    const stepTypes = (interaction.steps ?? [])
      .map((step) => step.type)
      .join(", ");

    throw new Error(
      `Gemini returned no text. Interaction status: ${
        interaction.status ?? "unknown"
      }. Steps: ${stepTypes || "none"}.`,
    );
  }

  return output;
}

export async function generateGeminiJson({
  prompt,
  schema,
  systemInstruction = "Return valid structured JSON.",
  temperature = 0.3,
  maxOutputTokens = 512,
}) {
  if (!schema || typeof schema !== "object") {
    throw new Error("A valid JSON schema is required.");
  }

  const interaction = await createInteraction({
    prompt,
    systemInstruction,
    temperature,
    maxOutputTokens,
    responseFormat: {
      type: "text",
      mime_type: "application/json",
      schema,
    },
  });

  const output = interaction.output_text?.trim();

  if (!output) {
    const stepTypes = (interaction.steps ?? [])
      .map((step) => step.type)
      .join(", ");

    throw new Error(
      `Gemini returned no text. Interaction status: ${
        interaction.status ?? "unknown"
      }. Steps: ${stepTypes || "none"}.`,
    );
  }

  try {
    return JSON.parse(output);
  } catch {
    throw new Error("Gemini returned invalid JSON.");
  }
}
