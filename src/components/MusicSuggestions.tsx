import { useState } from "react";
import { Button } from "@/components/ui/button";

interface MusicSuggestionsProps {
  mood: string;
  isVisible: boolean;
  onClose: () => void;
}

const musicRecommendations = {
  happy: {
    playlists: [
      { name: "Good Vibes Only", platform: "Spotify", genre: "Pop/Indie" },
      { name: "Happy Hits", platform: "Apple Music", genre: "Pop" },
      { name: "Sunshine State of Mind", platform: "YouTube Music", genre: "Feel-good" }
    ],
    artists: ["Pharrell Williams", "Bruno Mars", "Dua Lipa", "The Weeknd"],
    ambient: "Birds chirping, gentle breeze"
  },
  calm: {
    playlists: [
      { name: "Peaceful Piano", platform: "Spotify", genre: "Classical/Ambient" },
      { name: "Chill Lofi Beats", platform: "Apple Music", genre: "Lo-fi" },
      { name: "Meditation Sounds", platform: "YouTube Music", genre: "Ambient" }
    ],
    artists: ["Ólafur Arnalds", "Nils Frahm", "Max Richter", "Brian Eno"],
    ambient: "Ocean waves, soft rain"
  },
  energetic: {
    playlists: [
      { name: "Power Workout", platform: "Spotify", genre: "Electronic/Rock" },
      { name: "Beast Mode", platform: "Apple Music", genre: "Hip-hop/Rock" },
      { name: "Adrenaline Rush", platform: "YouTube Music", genre: "EDM" }
    ],
    artists: ["Skrillex", "Eminem", "Imagine Dragons", "The Chainsmokers"],
    ambient: "Thunder sounds, energetic beats"
  },
  melancholy: {
    playlists: [
      { name: "Sad Songs & Rainy Days", platform: "Spotify", genre: "Indie/Alternative" },
      { name: "Melancholic Moods", platform: "Apple Music", genre: "Alternative" },
      { name: "Contemplative Sounds", platform: "YouTube Music", genre: "Indie" }
    ],
    artists: ["Radiohead", "Bon Iver", "The National", "Phoebe Bridgers"],
    ambient: "Gentle rain, distant thunder"
  },
  excited: {
    playlists: [
      { name: "Party Anthems", platform: "Spotify", genre: "Pop/Dance" },
      { name: "Celebration Hits", platform: "Apple Music", genre: "Pop" },
      { name: "Feel the Beat", platform: "YouTube Music", genre: "Dance" }
    ],
    artists: ["Calvin Harris", "Daft Punk", "David Guetta", "Marshmello"],
    ambient: "Festival sounds, crowd cheering"
  },
  peaceful: {
    playlists: [
      { name: "Zen Garden", platform: "Spotify", genre: "Ambient/Nature" },
      { name: "Mindful Moments", platform: "Apple Music", genre: "Meditation" },
      { name: "Tranquil Escape", platform: "YouTube Music", genre: "New Age" }
    ],
    artists: ["Ludovico Einaudi", "Kiasmos", "Emancipator", "Tycho"],
    ambient: "Forest sounds, flowing water"
  }
};

const MusicSuggestions = ({ mood, isVisible, onClose }: MusicSuggestionsProps) => {
  const [activeTab, setActiveTab] = useState("playlists");

  if (!isVisible || !mood) return null;

  const suggestions = musicRecommendations[mood as keyof typeof musicRecommendations];

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Spotify": return "🎵";
      case "Apple Music": return "🍎";
      case "YouTube Music": return "📺";
      default: return "🎶";
    }
  };

  const searchUrl = (query: string, platform: string) => {
    switch (platform) {
      case "Spotify":
        return `https://open.spotify.com/search/${encodeURIComponent(query)}`;
      case "Apple Music":
        return `https://music.apple.com/search?term=${encodeURIComponent(query)}`;
      case "YouTube Music":
        return `https://music.youtube.com/search?q=${encodeURIComponent(query)}`;
      default:
        return `https://www.google.com/search?q=${encodeURIComponent(query + " music")}`;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-card w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              🎵 Music for Your {mood.charAt(0).toUpperCase() + mood.slice(1)} Mood
            </h2>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white text-2xl leading-none"
            >
              ×
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/20">
          {["playlists", "artists", "ambient"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 p-4 text-white capitalize transition-all ${
                activeTab === tab 
                  ? "bg-white/10 border-b-2 border-white/50" 
                  : "hover:bg-white/5"
              }`}
            >
              {tab === "ambient" ? "Ambient Sounds" : tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {activeTab === "playlists" && (
            <div className="space-y-4">
              <p className="text-white/80 mb-4">Perfect playlists to match your vibe:</p>
              {suggestions.playlists.map((playlist, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                  <div>
                    <div className="flex items-center gap-2">
                      <span>{getPlatformIcon(playlist.platform)}</span>
                      <h3 className="font-semibold text-white">{playlist.name}</h3>
                    </div>
                    <p className="text-sm text-white/60">{playlist.genre} • {playlist.platform}</p>
                  </div>
                  <Button
                    onClick={() => window.open(searchUrl(playlist.name, playlist.platform), '_blank')}
                    className="bg-white/20 hover:bg-white/30 text-white border-none"
                    size="sm"
                  >
                    Listen
                  </Button>
                </div>
              ))}
            </div>
          )}

          {activeTab === "artists" && (
            <div className="space-y-4">
              <p className="text-white/80 mb-4">Artists that capture this mood:</p>
              <div className="grid grid-cols-2 gap-3">
                {suggestions.artists.map((artist, index) => (
                  <div
                    key={index}
                    onClick={() => window.open(searchUrl(artist, "Spotify"), '_blank')}
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer text-center"
                  >
                    <div className="text-2xl mb-2">🎤</div>
                    <h3 className="font-medium text-white">{artist}</h3>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ambient" && (
            <div className="text-center space-y-6">
              <p className="text-white/80">Perfect ambient sounds for your {mood} mood:</p>
              <div className="p-6 rounded-xl bg-white/5">
                <div className="text-4xl mb-3">🔊</div>
                <h3 className="text-lg font-semibold text-white mb-2">Recommended Sounds</h3>
                <p className="text-white/80">{suggestions.ambient}</p>
              </div>
              <Button
                onClick={() => window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(suggestions.ambient + " ambient sounds")}`, '_blank')}
                className="bg-white/20 hover:bg-white/30 text-white border-none"
              >
                Find Ambient Sounds 🔍
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MusicSuggestions;