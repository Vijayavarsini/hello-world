import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMoodStorage } from "@/hooks/useMoodStorage";
import MoodBackground from "@/components/MoodBackground";
import MoodSelector from "@/components/MoodSelector";
import MoodQuote from "@/components/MoodQuote";
import MoodHistory from "@/components/MoodHistory";
import MusicSuggestions from "@/components/MusicSuggestions";
import FloatingMusic from "@/components/FloatingMusic";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [selectedMood, setSelectedMood] = useState("calm");
  const [showHistory, setShowHistory] = useState(false);
  const [showMusic, setShowMusic] = useState(false);
  const { toast } = useToast();
  const { entries, addEntry, getTodaysEntry } = useMoodStorage();

  const todaysEntry = getTodaysEntry();

  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
  };

  const handleSaveMood = () => {
    if (selectedMood) {
      addEntry(selectedMood);
      toast({
        title: "Mood Saved! ✨",
        description: `Your ${selectedMood} vibe has been captured for today.`,
      });
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <MoodBackground mood={selectedMood} />
      <FloatingMusic mood={selectedMood} />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 float-element">
          <h1 className="text-5xl md:text-7xl font-bold text-white text-shadow-lg">
            MoodVibe
          </h1>
          <p className="text-xl md:text-2xl text-white/80 font-light">
            How are you feeling today?
          </p>
        </div>

        {/* Mood Selector */}
        <MoodSelector selectedMood={selectedMood} onMoodSelect={handleMoodSelect} />

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Button 
            onClick={handleSaveMood}
            className="glass-card px-8 py-3 text-lg font-semibold text-white border-white/30 hover:bg-white/20 transition-all"
            disabled={!!todaysEntry}
          >
            {todaysEntry ? "Already logged today! ✓" : "Save My Mood"}
          </Button>
          
          <Button
            onClick={() => setShowMusic(true)}
            className="glass-card px-8 py-3 text-lg font-semibold text-white border-white/30 hover:bg-white/20 transition-all"
          >
            🎵 Music Vibes
          </Button>
          
          <Button
            onClick={() => setShowHistory(true)}
            variant="outline"
            className="glass-card px-8 py-3 text-lg font-semibold text-white border-white/30 hover:bg-white/10 transition-all"
          >
            View History
          </Button>
        </div>

        {/* Quote Section */}
        {selectedMood && <MoodQuote mood={selectedMood} />}

        {/* Today's mood indicator */}
        {todaysEntry && (
          <div className="glass-card p-4 text-center">
            <p className="text-white/80">
              Today you're feeling <span className="font-semibold capitalize text-white">{todaysEntry.mood}</span>
            </p>
          </div>
        )}
      </div>

      {/* Modals */}
      <MoodHistory 
        entries={entries}
        isVisible={showHistory}
        onClose={() => setShowHistory(false)}
      />

      <MusicSuggestions
        mood={selectedMood}
        isVisible={showMusic}
        onClose={() => setShowMusic(false)}
      />
    </div>
  );
};

export default Index;
