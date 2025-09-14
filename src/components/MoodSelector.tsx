interface MoodSelectorProps {
  selectedMood: string;
  onMoodSelect: (mood: string) => void;
}

const moods = [
  { id: 'happy', label: 'Happy', emoji: '😊', description: 'Joyful and bright' },
  { id: 'calm', label: 'Calm', emoji: '😌', description: 'Peaceful and serene' },
  { id: 'energetic', label: 'Energetic', emoji: '⚡', description: 'Full of energy' },
  { id: 'melancholy', label: 'Melancholy', emoji: '😔', description: 'Thoughtful and blue' },
  { id: 'excited', label: 'Excited', emoji: '🎉', description: 'Thrilled and pumped' },
  { id: 'peaceful', label: 'Peaceful', emoji: '🧘', description: 'Zen and balanced' },
];

const MoodSelector = ({ selectedMood, onMoodSelect }: MoodSelectorProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-2xl">
      {moods.map((mood) => (
        <div
          key={mood.id}
          onClick={() => onMoodSelect(mood.id)}
          className={`mood-card text-center ${
            selectedMood === mood.id ? 'mood-card-selected' : ''
          }`}
        >
          <div className="text-4xl mb-2">{mood.emoji}</div>
          <h3 className="text-lg font-semibold text-white mb-1">{mood.label}</h3>
          <p className="text-sm text-white/70">{mood.description}</p>
        </div>
      ))}
    </div>
  );
};

export default MoodSelector;