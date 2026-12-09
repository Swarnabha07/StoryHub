import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const { generateGeminiJson, generateGeminiText } =
  await import("../lib/ai/providers/geminiProvider.js");

async function testGemini() {
  try {
    console.log("Testing StoryHub Gemini provider...\n");

    // Test 1: Structured JSON generation
    console.log("1. Testing JSON generation...");

    const jsonResult = await generateGeminiJson({
      prompt:
        "Return status as ok and message as StoryHub Gemini connection successful.",

      schema: {
        type: "object",
        properties: {
          status: { type: "string" },
          message: { type: "string" },
        },
        required: ["status", "message"],
      },

      systemInstruction:
        "You are an API integration test assistant. Follow the JSON schema exactly.",

      maxOutputTokens: 1024,
    });

    console.log("JSON generation successful:");
    console.log(jsonResult);

    // Test 2: Plain text generation
    console.log("\n2. Testing text generation...");

    const textResult = await generateGeminiText({
      prompt:
        "In one short sentence, explain what an AI writing assistant does.",
      maxOutputTokens: 1024,
    });

    console.log("Text generation successful:");
    console.log(textResult);

    console.log("\nAll Gemini provider tests passed!");
  } catch (error) {
    console.error("\nGemini provider test failed:");
    console.error("Message:", error.message);

    if (error.status) {
      console.error("HTTP status:", error.status);
    }

    process.exitCode = 1;
  }
}

await testGemini();
