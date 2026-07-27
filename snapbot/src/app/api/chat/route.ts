import { db } from "@/db";
import { commands, logs, settings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: Request) {
  try {
    const { message, sender } = await req.json();

    // 1. Get bot settings
    const [botSettings] = await db.select().from(settings).limit(1);
    
    let actionTaken = "Aucune action";
    let botResponse = null;

    // 2. Priority: Check manual commands first
    const allCommands = await db.select().from(commands).where(eq(commands.isActive, true));
    for (const cmd of allCommands) {
      if (message.toLowerCase().includes(cmd.trigger.toLowerCase())) {
        botResponse = cmd.response;
        actionTaken = `Réponse Manuelle: ${cmd.trigger}`;
        break;
      }
    }

    // 3. If no manual command and AI is enabled, use OpenAI
    if (!botResponse && botSettings?.aiEnabled && botSettings?.openaiApiKey) {
      try {
        const openai = new OpenAI({
          apiKey: botSettings.openaiApiKey,
        });

        const completion = await openai.chat.completions.create({
          messages: [
            { role: "system", content: `${botSettings.aiPrompt} L'utilisateur actuel s'appelle ${sender}.` },
            { role: "user", content: message }
          ],
          model: "gpt-3.5-turbo",
          max_tokens: 150,
        });

        botResponse = completion.choices[0].message.content;
        actionTaken = "Réponse IA (OpenAI)";
      } catch (aiError: any) {
        console.error("AI Error:", aiError);
        actionTaken = `Erreur IA: ${aiError.message}`;
      }
    }

    // 4. Log the activity
    await db.insert(logs).values({
      message,
      sender,
      actionTaken,
    });

    return NextResponse.json({ 
      response: botResponse,
      action: actionTaken
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
