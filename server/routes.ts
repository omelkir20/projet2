import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.courses.list.path, async (req, res) => {
    const courses = await storage.getCourses();
    res.json(courses);
  });

  app.get(api.courses.get.path, async (req, res) => {
    const course = await storage.getCourse(Number(req.params.id));
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  });

  app.get(api.chat.history.path, async (req, res) => {
    const messages = await storage.getMessages();
    res.json(messages);
  });

  app.post(api.chat.send.path, async (req, res) => {
    try {
      const input = api.chat.send.input.parse(req.body);
      
      // Save user message
      await storage.addMessage({ role: "user", content: input.message });

      // Get history
      const history = await storage.getMessages();
      const openAiMessages = history.map(m => ({
        role: m.role as "user" | "assistant",
        content: m.content
      }));

      // System prompt for pedagogical assistant
      openAiMessages.unshift({
        role: "system",
        content: "You are a helpful pedagogical AI assistant for an online learning platform. You help students understand concepts related to React, Next.js, and web development. You reply in French. Be concise and encouraging."
      });

      // Call OpenAI (via Replit AI Integrations)
      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: openAiMessages as any,
      });

      const assistantMessage = response.choices[0]?.message?.content || "Je suis désolé, je n'ai pas pu générer une réponse.";
      
      // Save assistant message
      const savedMsg = await storage.addMessage({ role: "assistant", content: assistantMessage });

      res.status(200).json(savedMsg);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("Chat error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.chat.clear.path, async (req, res) => {
    await storage.clearMessages();
    res.status(204).send();
  });

  return httpServer;
}
