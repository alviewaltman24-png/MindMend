import { 
  type JournalEntry, 
  type InsertJournalEntry,
  type AISuggestion,
  type InsertAISuggestion
} from "@shared/schema";
import { db } from "./db";
import { journalEntries, aiSuggestions } from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry>;
  getJournalEntries(): Promise<JournalEntry[]>;
  getJournalEntry(id: string): Promise<JournalEntry | undefined>;
  updateJournalEntry(id: string, responses: string[]): Promise<JournalEntry | undefined>;
  
  createAISuggestion(suggestion: InsertAISuggestion): Promise<AISuggestion>;
  getAISuggestionsByEntry(entryId: string): Promise<AISuggestion[]>;
  updateAISuggestionAccepted(id: string, accepted: number): Promise<void>;
}

export class DbStorage implements IStorage {
  async createJournalEntry(entry: InsertJournalEntry): Promise<JournalEntry> {
    const [newEntry] = await db.insert(journalEntries).values(entry).returning();
    return newEntry;
  }

  async getJournalEntries(): Promise<JournalEntry[]> {
    return await db.select().from(journalEntries).orderBy(desc(journalEntries.createdAt));
  }

  async getJournalEntry(id: string): Promise<JournalEntry | undefined> {
    const [entry] = await db.select().from(journalEntries).where(eq(journalEntries.id, id));
    return entry;
  }

  async updateJournalEntry(id: string, responses: string[]): Promise<JournalEntry | undefined> {
    const [updatedEntry] = await db
      .update(journalEntries)
      .set({ responses })
      .where(eq(journalEntries.id, id))
      .returning();
    return updatedEntry;
  }

  async createAISuggestion(suggestion: InsertAISuggestion): Promise<AISuggestion> {
    const [newSuggestion] = await db.insert(aiSuggestions).values(suggestion).returning();
    return newSuggestion;
  }

  async getAISuggestionsByEntry(entryId: string): Promise<AISuggestion[]> {
    return await db.select().from(aiSuggestions).where(eq(aiSuggestions.entryId, entryId));
  }

  async updateAISuggestionAccepted(id: string, accepted: number): Promise<void> {
    await db.update(aiSuggestions).set({ accepted }).where(eq(aiSuggestions.id, id));
  }
}

export const storage = new DbStorage();
