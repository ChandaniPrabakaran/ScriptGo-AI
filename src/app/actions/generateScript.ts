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
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const languageInstruction = formData.language && formData.language !== "English"
        ? `STRICT REQUIREMENT: The ENTITY of the script, including BOTH the 'visual' descriptions and the 'audio/dialogue' content, MUST be written entirely in ${formData.language}. Do not use any English.`
        : "";
    const frameworkInstruction = formData.framework && formData.framework !== "None"
        ? `Follow the ${formData.framework} marketing framework strictly for the structure of the script.`
        : "";

    const prompt = `
    Generate a ${formData.platform} script about "${formData.topic}" with a ${formData.tone} tone.
    ${languageInstruction}
    ${frameworkInstruction}
    
    The output must be a JSON object with a 'content' field that is an array of objects.
    Each object in the array represents a scene or segment and MUST have two fields:
    - 'visual': Detailed visual cue or instructions for the camera/editor, written COMPLETELY in ${formData.language || 'English'}.
    - 'audio': The exact words to be spoken or sound effects, written COMPLETELY in ${formData.language || 'English'}.

    Return ONLY the JSON object. Do not include any other text, markdown formatting, or English translations.
  `;

    try {
        const response = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
                {
                    role: "system",
                    content: "You are a professional scriptwriter. Respond only with valid JSON.",
                },
                { role: "user", content: prompt },
            ],
        });

        const content = response.choices[0].message.content || "{}";
        const cleanJson = content.replace(/```json|```/g, "").trim();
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
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error("Unauthorized");
    }

    const languageInstruction = formData.language && formData.language !== "English"
        ? `STRICT REQUIREMENT: Everything in the response MUST be written in ${formData.language}.`
        : "";

    const prompt = `
    Create a ${formData.days}-day content calendar about "${formData.topic}" for ${formData.platform}.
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
                    content: "You are an expert content strategist and scriptwriter. Respond only with valid JSON.",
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
