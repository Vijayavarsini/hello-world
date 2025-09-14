import { useEffect, useState } from "react";

interface MoodBackgroundProps {
  mood: string;
}

const MoodBackground = ({ mood }: MoodBackgroundProps) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; size: number; delay: number; color: string }>>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Trigger transition effect
    setIsTransitioning(true);
    const timeout = setTimeout(() => setIsTransitioning(false), 1500);

    // Generate mood-specific particles
    const moodColors = {
      happy: ['#FFD700', '#FFA500', '#FF6347'],
      calm: ['#87CEEB', '#4682B4', '#6495ED'],
      energetic: ['#FF1493', '#FF69B4', '#DA70D6'],
      melancholy: ['#708090', '#778899', '#B0C4DE'],
      excited: ['#9370DB', '#8A2BE2', '#BA55D3'],
      peaceful: ['#98FB98', '#90EE90', '#32CD32']
    };

    const colors = moodColors[mood as keyof typeof moodColors] || moodColors.calm;
    
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 12 + 6,
      delay: Math.random() * 15,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);

    return () => clearTimeout(timeout);
  }, [mood]);

  return (
    <>
      <div className={`mood-bg mood-bg-${mood || 'calm'} ${isTransitioning ? 'opacity-80' : 'opacity-100'} transition-opacity duration-1000`} />
      
      {/* Enhanced Particles */}
      <div className="particles">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              animationDelay: `${particle.delay}s`,
              opacity: 0.4,
              borderRadius: '50%',
              boxShadow: `0 0 ${particle.size}px ${particle.color}40`
            }}
          />
        ))}
      </div>

      {/* Mood-specific overlay effects */}
      <div className={`fixed inset-0 pointer-events-none transition-opacity duration-1000 ${mood ? 'opacity-100' : 'opacity-0'}`}>
        {mood === 'happy' && (
          <div className="absolute top-10 left-10 text-6xl animate-bounce opacity-30">☀️</div>
        )}
        {mood === 'calm' && (
          <div className="absolute bottom-20 right-20 text-5xl animate-pulse opacity-25">🌙</div>
        )}
        {mood === 'energetic' && (
          <div className="absolute top-20 right-10 text-6xl animate-spin opacity-30" style={{ animationDuration: '3s' }}>⚡</div>
        )}
        {mood === 'melancholy' && (
          <div className="absolute top-32 left-20 text-5xl animate-pulse opacity-20">🌧️</div>
        )}
        {mood === 'excited' && (
          <div className="absolute bottom-32 left-16 text-6xl animate-bounce opacity-35">🎆</div>
        )}
        {mood === 'peaceful' && (
          <div className="absolute top-16 right-32 text-5xl animate-pulse opacity-25">🕊️</div>
        )}
      </div>
    </>
  );
};

export default MoodBackground;