import { useState, useEffect } from "react";

interface MoodEntry {
  id: string;
  mood: string;
  date: string;
  note?: string;
}

const STORAGE_KEY = "moodvibe-entries";

export const useMoodStorage = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setEntries(JSON.parse(stored));
      } catch (error) {
        console.error("Error parsing stored mood entries:", error);
      }
    }
  }, []);

  const addEntry = (mood: string, note?: string) => {
    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      mood,
      date: new Date().toISOString(),
      note,
    };

    const updatedEntries = [newEntry, ...entries].slice(0, 30); // Keep last 30 entries
    setEntries(updatedEntries);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries));

    return newEntry;
  };

  const getTodaysEntry = () => {
    const today = new Date().toDateString();
    return entries.find(entry => 
      new Date(entry.date).toDateString() === today
    );
  };

  return {
    entries,
    addEntry,
    getTodaysEntry,
  };
};