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

    const languageInstruction = formData.language ? `The entire script MUST be written in ${formData.language}.` : "";
    const frameworkInstruction = formData.framework && formData.framework !== "None"
        ? `Follow the ${formData.framework} marketing framework strictly for the structure of the script.`
        : "";

    const prompt = `
    Generate a ${formData.platform} script about "${formData.topic}" with a ${formData.tone} tone.
    ${languageInstruction}
    ${frameworkInstruction}
    
    The output must be a JSON object with a 'content' field that is an array of objects.
    Each object in the array represents a scene or segment and MUST have two fields:
    - 'visual': Detailed visual cue or instructions for the camera/editor. (Keep visual instructions in English but ensure the description matches the context).
    - 'audio': The exact words to be spoken or sound effects in ${formData.language || 'English'}.

    Return ONLY the JSON object. Do not include any other text or markdown formatting.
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
