import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJournalEntrySchema, insertAISuggestionSchema } from "@shared/schema";
import { analyzeThoughtPattern } from "./lib/openai";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/journal-entries", async (req, res) => {
    try {
      const entries = await storage.getJournalEntries();
      res.json(entries);
    } catch (error) {
      console.error("Error fetching journal entries:", error);
      res.status(500).json({ error: "Failed to fetch journal entries" });
    }
  });

  app.get("/api/journal-entries/:id", async (req, res) => {
    try {
      const entry = await storage.getJournalEntry(req.params.id);
      if (!entry) {
        return res.status(404).json({ error: "Entry not found" });
      }
      res.json(entry);
    } catch (error) {
      console.error("Error fetching journal entry:", error);
      res.status(500).json({ error: "Failed to fetch journal entry" });
    }
  });

  app.post("/api/journal-entries", async (req, res) => {
    try {
      const validatedData = insertJournalEntrySchema.parse(req.body);
      const entry = await storage.createJournalEntry(validatedData);
      res.status(201).json(entry);
    } catch (error) {
      console.error("Error creating journal entry:", error);
      res.status(400).json({ error: "Invalid journal entry data" });
    }
  });

  app.patch("/api/journal-entries/:id", async (req, res) => {
    try {
      const { responses } = req.body;
      
      if (!responses || !Array.isArray(responses)) {
        return res.status(400).json({ error: "Responses array is required" });
      }

      const entry = await storage.updateJournalEntry(req.params.id, responses);
      
      if (!entry) {
        return res.status(404).json({ error: "Entry not found" });
      }

      res.json(entry);
    } catch (error) {
      console.error("Error updating journal entry:", error);
      res.status(500).json({ error: "Failed to update journal entry" });
    }
  });

  app.post("/api/analyze-thought", async (req, res) => {
    try {
      const { thought } = req.body;
      
      if (!thought || typeof thought !== "string") {
        return res.status(400).json({ error: "Thought text is required" });
      }

      const analysis = await analyzeThoughtPattern(thought);
      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing thought:", error);
      res.status(500).json({ error: "Failed to analyze thought pattern" });
    }
  });

  app.post("/api/ai-suggestions", async (req, res) => {
    try {
      const validatedData = insertAISuggestionSchema.parse(req.body);
      const suggestion = await storage.createAISuggestion(validatedData);
      res.status(201).json(suggestion);
    } catch (error) {
      console.error("Error creating AI suggestion:", error);
      res.status(400).json({ error: "Invalid AI suggestion data" });
    }
  });

  app.get("/api/ai-suggestions/:entryId", async (req, res) => {
    try {
      const suggestions = await storage.getAISuggestionsByEntry(req.params.entryId);
      res.json(suggestions);
    } catch (error) {
      console.error("Error fetching AI suggestions:", error);
      res.status(500).json({ error: "Failed to fetch AI suggestions" });
    }
  });

  app.patch("/api/ai-suggestions/:id/accept", async (req, res) => {
    try {
      const { accepted } = req.body;
      await storage.updateAISuggestionAccepted(req.params.id, accepted ? 1 : 0);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating AI suggestion:", error);
      res.status(500).json({ error: "Failed to update AI suggestion" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
