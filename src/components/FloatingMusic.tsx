import { useEffect, useState } from "react";

interface FloatingMusicProps {
  mood: string;
}

const FloatingMusic = ({ mood }: FloatingMusicProps) => {
  const [notes, setNotes] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate fewer, more subtle music notes
    const newNotes = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 10,
    }));
    setNotes(newNotes);
  }, [mood]);

  const musicSymbols = ['♪', '♫', '♬', '🎵', '🎶'];

  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      {notes.map((note, index) => (
        <div
          key={note.id}
          className="absolute text-white/20 text-2xl animate-pulse"
          style={{
            left: `${note.x}%`,
            top: `${note.y}%`,
            animationDelay: `${note.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          {musicSymbols[index % musicSymbols.length]}
        </div>
      ))}
    </div>
  );
};

export default FloatingMusic;