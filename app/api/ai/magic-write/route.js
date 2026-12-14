import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/app/api/auth/[...nextauth]/route.js";

import { validateMagicWriteRequest } from "@/lib/ai/magicWriteValidation.js";
import { generateMagicWrite } from "@/lib/ai/magicWriteService.js";
import { checkMagicWriteRateLimit } from "@/lib/ai/magicWriteRateLimiter.js";

/**
 * POST /api/ai/magic-write
 *
 * Authenticates the user, validates the request,
 * checks the rate limit, and generates an article.
 */
export async function POST(request) {
  try {
    // 1. Authenticate the user.
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          error: "You must be logged in to use Magic Write.",
        },
        { status: 401 },
      );
    }

    // 2. Parse the incoming request.
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON request body.",
        },
        { status: 400 },
      );
    }

    // 3. Validate the request.
    const validation = validateMagicWriteRequest(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: validation.error,
        },
        { status: 400 },
      );
    }

    // 4. Check the user's Magic Write rate limit.
    let rateLimit;

    try {
      rateLimit = await checkMagicWriteRateLimit(String(session.user.id));
    } catch (error) {
      console.error("Magic Write Redis rate limiter error:", error);

      return NextResponse.json(
        {
          success: false,
          error:
            "Magic Write is temporarily unavailable. Please try again later.",
        },
        { status: 503 },
      );
    }

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: "Magic Write request limit reached. Please try again later.",
          retryAfter: rateLimit.retryAfter,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateLimit.retryAfter),
          },
        },
      );
    }

    // 5. Generate the article using Gemini.
    const data = await generateMagicWrite({
      prompt: validation.data.prompt,
    });

    // 6. Return the generated article.
    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Magic Write API error:", error);

    // Handle Gemini quota or temporary service failures.
    if (error.status === 429 || error.status >= 500) {
      return NextResponse.json(
        {
          success: false,
          error:
            "AI service is temporarily unavailable. Please try again later.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Unable to generate your article. Please try again.",
      },
      { status: 502 },
    );
  }
}
