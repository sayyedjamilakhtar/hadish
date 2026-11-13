import { NextRequest, NextResponse } from "next/server";

// In-memory cache for generated word audio so repeat requests are instantaneous
const audioCache = new Map<string, Buffer>();

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const text = searchParams.get("text") || "";
    const cleanText = text
      .split("/")[0]
      .replace(/[؛،؟]/g, "")
      .trim();

    if (!cleanText) {
      return NextResponse.json(
        { error: "Text parameter is required." },
        { status: 400 }
      );
    }

    if (cleanText.length > 300) {
      return NextResponse.json(
        { error: "Text is too long (max 300 characters)." },
        { status: 400 }
      );
    }

    const cacheKey = cleanText;
    if (audioCache.has(cacheKey)) {
      const cached = audioCache.get(cacheKey)!;
      return new NextResponse(new Uint8Array(cached), {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "Cache-Control": "public, max-age=2592000, immutable",
          "Content-Length": String(cached.length),
        },
      });
    }

    // Google Translate TTS endpoint with Arabic language model
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(
      cleanText
    )}&tl=ar&client=tw-ob`;

    const upstream = await fetch(ttsUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        Referer: "https://translate.google.com/",
      },
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: `Upstream TTS error: ${upstream.status}` },
        { status: 502 }
      );
    }

    const arrayBuf = await upstream.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);

    // Cache in memory if size is reasonable
    if (buffer.length > 0 && buffer.length < 500000) {
      audioCache.set(cacheKey, buffer);
    }

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=2592000, immutable",
        "Content-Length": String(buffer.length),
      },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

