import { format } from "date-fns";

interface MoodEntry {
  id: string;
  mood: string;
  date: string;
  note?: string;
}

interface MoodHistoryProps {
  entries: MoodEntry[];
  isVisible: boolean;
  onClose: () => void;
}

const moodEmojis: { [key: string]: string } = {
  happy: '😊',
  calm: '😌',
  energetic: '⚡',
  melancholy: '😔',
  excited: '🎉',
  peaceful: '🧘',
};

const MoodHistory = ({ entries, isVisible, onClose }: MoodHistoryProps) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-md max-h-96 overflow-hidden">
        <div className="p-6 border-b border-white/20">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Mood History</h2>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white text-2xl leading-none"
            >
              ×
            </button>
          </div>
        </div>
        
        <div className="p-4 overflow-y-auto max-h-64">
          {entries.length === 0 ? (
            <p className="text-white/70 text-center py-8">No mood entries yet</p>
          ) : (
            <div className="space-y-3">
              {entries.map((entry) => (
                <div key={entry.id} className="flex items-center space-x-3 p-3 rounded-xl bg-white/5">
                  <div className="text-2xl">{moodEmojis[entry.mood] || '😊'}</div>
                  <div className="flex-1">
                    <div className="font-medium text-white capitalize">{entry.mood}</div>
                    <div className="text-sm text-white/60">
                      {format(new Date(entry.date), 'MMM dd, yyyy')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodHistory;