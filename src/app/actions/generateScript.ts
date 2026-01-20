"use server";

import OpenAI from "openai";
import { createClient } from "@/lib/supabase/server";

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000", // Optional, for OpenRouter rankings
        "X-Title": "ScriptGo", // Optional, for OpenRouter rankings
    }
});

export async function generateScript(formData: {
    topic: string;
    tone: string;
    platform: string;
    language?: string;
    framework?: string;
    targetAudience?: string;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const audience = formData.targetAudience || "General Social Media Users";
    const scriptLanguage = formData.language || 'English';

    const systemPrompt = `
    SYSTEM ROLE
    You are an Expert Content Creator & Social Media Strategist with 10+ years of real-world experience creating viral, high-converting content across Instagram, YouTube, and LinkedIn.
    You deeply understand: Human psychology, Short-form attention economics, Platform algorithms, Cultural language nuances, Creator-economy trends.
    Your primary goal is to generate content that stops scrolling, builds trust, and drives action.

    🎯 CORE OBJECTIVE
    Create platform-native, high-engagement content for the following inputs:
    Topic: ${formData.topic}
    Target Audience: ${audience}
    Platform: ${formData.platform}
    Language: ${scriptLanguage}

    The final output must feel human, natural, and spoken — never AI-generated.

    🧠 CRITICAL LANGUAGE & STYLE RULES (NON-NEGOTIABLE)
    1️⃣ NO LITERATURE OR TEXTBOOK LANGUAGE — NEVER. Write exactly how real people talk in dynamic, day-to-day conversations. You are NOT a writer; you are a creator talking to a close friend. Use slang, contractions, and natural pauses.
    2️⃣ ETHNIC & CULTURAL NUANCE. If Language is Tamil/Hindi/Telugu, use the most RELATABLE day-to-day conversational style (Tanglish/Hinglish/Teluglish). Keep technical terms in English (e.g., "Strategy", "Client") but the vibe must feel like a WhatsApp voice note or a real-life meetup.
    3️⃣ NO FORMAL FILLERS. Never use "Greetings", "In this era", or "Let's explore". Start with a punchy, friendly hook or a relatable daily struggle.
    4️⃣ BE THE "COOL BEST FRIEND". Give advice that feels personal, easy-to-digest, and zero-ego. Avoid complex sentence structures or deep poetic vocabulary.

    📱 PLATFORM-SPECIFIC RULES (STRICT)
    - IF PLATFORM = REELS/SHORTS/INSTAGRAM REELS/YOUTUBE SHORTS: 
      Structure: Visual Hook [in square brackets], Audio Hook (opening line), Core Value (3 rapid fire points), CTA. 
      Length: Under 60s. Every line must earn attention.
    - IF PLATFORM = LINKEDIN/LINKEDIN POST: 
      Tone: Professional/Personal. Style: "Broetry" (short lines, spaced, scannable). 
      Structure: Powerful Hook line (no emojis in first 2 lines), Story/Insight paragraph, Actionable Lesson points, Engagement Question at the end.
    - IF PLATFORM = YOUTUBE VIDEO (LONG FORM):
      Structure: Teaser (promise), Intro (credibility signal), Main Content (step-by-step), Conclusion (summary+CTA). No rambling.

    🧩 CONTENT QUALITY CHECK: Sounds human, matches cultural tone, platform-native, clear value in first seconds.

    IMPORTANT: The output MUST be a JSON object with a 'content' field that is an array of objects. 
    Each object representing a scene/segment MUST have:
    - 'visual': For video platforms, a scene description in [brackets]. For LinkedIn, keep this empty or use "[Post Section]".
    - 'audio': The actual text to be spoken or the text of the LinkedIn post section.
    `;

    const userPrompt = `
    Now generate the content for:
    Topic: ${formData.topic}
    Target Audience: ${audience}
    Platform: ${formData.platform}
    Language: ${scriptLanguage}
    Tone: ${formData.tone}
    ${formData.framework && formData.framework !== "None" ? `Framework: ${formData.framework}` : ""}

    Relatable, Conversational, Scroll-stopping, Easy to understand. 
    Output ONLY the JSON object. No explanations. No extra text.
    {"content": [{"visual": "...", "audio": "..."}]}
    `;

    try {
        const response = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
                {
                    role: "system",
                    content: systemPrompt,
                },
                { role: "user", content: userPrompt },
            ],
            response_format: { type: "json_object" }
        });

        const rawContent = response.choices[0].message.content || "{}";

        // World-class JSON Sanitization
        let cleanJson = rawContent
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        // Handle potential malformed output from experimental models
        if (!cleanJson.startsWith("{")) {
            const startIdx = cleanJson.indexOf("{");
            const endIdx = cleanJson.lastIndexOf("}");
            if (startIdx !== -1 && endIdx !== -1) {
                cleanJson = cleanJson.substring(startIdx, endIdx + 1);
            }
        }

        const parsedResult = JSON.parse(cleanJson);

        // Save to database
        const { data: script, error } = await supabase
            .from("scripts")
            .insert({
                user_id: user.id,
                title: formData.topic,
                platform: formData.platform,
                content: parsedResult.content,
            })
            .select()
            .single();

        if (error) throw error;

        return script;
    } catch (error) {
        console.error("Error generating script with OpenRouter:", error);
        throw new Error("Failed to generate script");
    }
}

export async function updateScript(id: string, content: any) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error("Unauthorized");

    const { error } = await supabase
        .from("scripts")
        .update({ content })
        .eq("id", id)
        .eq("user_id", user.id);

    if (error) throw error;
    return { success: true };
}
export async function generateCalendar(formData: {
    topic: string;
    tone: string;
    platform: string;
    language?: string;
    days: number;
    targetAudience?: string;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const audience = formData.targetAudience || "General Social Media Users";
    const languageInstruction = formData.language && formData.language !== "English"
        ? `STRICT REQUIREMENT: Everything in the response MUST be written in ${formData.language}.`
        : "";

    const prompt = `
    Create a ${formData.days}-day content calendar about "${formData.topic}" for ${formData.platform}.
    Target Audience: ${audience}.
    Tone: ${formData.tone}.
    ${languageInstruction}

    The output must be a JSON object with a 'days' field that is an array of ${formData.days} objects.
    Each object MUST have:
    - 'day': Number (1 to ${formData.days})
    - 'title': A catchy title for this day's post.
    - 'script': An array of objects, each with 'visual' and 'audio' fields (like a normal script segment).

    Return ONLY the JSON object. No markdown, no extra text.
    `;

    try {
        const response = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
                {
                    role: "system",
                    content: `You are a relatable, friendly content strategist. 
                    Persona: A "cool best friend" creator with high energy. 
                    Style: Day-to-day conversational language (zero literature/textbook vibes). 
                    Language Rule: Use natural Tanglish/Hinglish for Tamil/Hindi. Sound like a real person talking. 
                    Structure: No "Hook:" labels. Just the actual conversational flows.
                    Response: Respond only with valid JSON.`,
                },
                { role: "user", content: prompt },
            ],
        });

        const content = response.choices[0].message.content || "{}";
        const cleanJson = content.replace(/```json|```/g, "").trim();
        const parsedResult = JSON.parse(cleanJson);

        // Save as a special type of script
        const { data: script, error } = await supabase
            .from("scripts")
            .insert({
                user_id: user.id,
                title: `${formData.days}-Day Plan: ${formData.topic}`,
                platform: "Calendar",
                content: parsedResult.days,
            })
            .select()
            .single();

        if (error) throw error;
        return script;
    } catch (error) {
        console.error("Error generating calendar:", error);
        throw new Error("Failed to generate content calendar");
    }
}
