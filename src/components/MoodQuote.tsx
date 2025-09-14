import { useEffect, useState } from "react";

interface MoodQuoteProps {
  mood: string;
}

const moodQuotes = {
  happy: [
    "Happiness is not something ready-made. It comes from your own actions.",
    "The purpose of our lives is to be happy.",
    "Count your age by friends, not years. Count your life by smiles, not tears.",
    "Life is really simple, but we insist on making it complicated.",
  ],
  calm: [
    "Peace comes from within. Do not seek it without.",
    "In the midst of movement and chaos, keep stillness inside of you.",
    "Calm mind brings inner strength and self-confidence.",
    "The quieter you become, the more able you are to hear.",
  ],
  energetic: [
    "Energy and persistence conquer all things.",
    "The way to get started is to quit talking and begin doing.",
    "It is during our darkest moments that we must focus to see the light.",
    "Success is walking from failure to failure with no loss of enthusiasm.",
  ],
  melancholy: [
    "The wound is the place where the Light enters you.",
    "Every moment of light and dark is a miracle.",
    "Tears are words that need to be written.",
    "Sometimes you need to sit lonely on the floor in a quiet room in order to hear your own voice.",
  ],
  excited: [
    "The best time to plant a tree was 20 years ago. The second best time is now.",
    "Adventure is worthwhile in itself.",
    "Life is either a daring adventure or nothing at all.",
    "The biggest adventure you can take is to live the life of your dreams.",
  ],
  peaceful: [
    "Nothing can bring you peace but yourself.",
    "Peace is not absence of conflict, it is the ability to handle conflict by peaceful means.",
    "If you want to make peace with your enemy, you have to work with your enemy.",
    "Peace cannot be kept by force; it can only be achieved by understanding.",
  ],
};

const MoodQuote = ({ mood }: MoodQuoteProps) => {
  const [currentQuote, setCurrentQuote] = useState("");

  useEffect(() => {
    if (mood && moodQuotes[mood as keyof typeof moodQuotes]) {
      const quotes = moodQuotes[mood as keyof typeof moodQuotes];
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
    }
  }, [mood]);

  if (!currentQuote) return null;

  return (
    <div className="glass-card p-6 max-w-xl mx-auto text-center float-element">
      <div className="text-3xl mb-4">💭</div>
      <blockquote className="text-lg text-white/90 font-medium italic leading-relaxed">
        "{currentQuote}"
      </blockquote>
    </div>
  );
};

export default MoodQuote;