import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";

export const commands = pgTable("commands", {
  id: uuid("id").defaultRandom().primaryKey(),
  trigger: text("trigger").notNull(),
  response: text("response").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const logs = pgTable("logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  message: text("message").notNull(),
  sender: text("sender").notNull(),
  actionTaken: text("action_taken"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const settings = pgTable("settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  botName: text("bot_name").default("SnapBot").notNull(),
  autoWelcome: boolean("auto_welcome").default(false).notNull(),
  welcomeMessage: text("welcome_message"),
  aiEnabled: boolean("ai_enabled").default(false).notNull(),
  aiPrompt: text("ai_prompt").default("Tu es un bot Snapchat amical et utile. Réponds de manière concise.").notNull(),
  openaiApiKey: text("openai_api_key"),
});
