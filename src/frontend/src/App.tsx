import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

type ProposalState = 'initial' | 'success' | 'thinking';

function App() {
  const [state, setState] = useState<ProposalState>('initial');
  const [noClickCount, setNoClickCount] = useState(0);

  const handleYes = () => {
    setState('success');
  };

  const handleNo = () => {
    setNoClickCount((prev) => prev + 1);
    setState('thinking');
    setTimeout(() => setState('initial'), 1500);
  };

  const getNoButtonText = () => {
    const messages = [
      'No',
      'Are you sure?',
      'Really?',
      'Think again...',
      'Please? 🥺',
      'One more chance?',
    ];
    return messages[Math.min(noClickCount, messages.length - 1)];
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/generated/valentine-hero-bg.dim_1920x1080.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/40 via-rose-900/30 to-rose-950/50" />
      </div>

      {/* Floating Hearts Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-rose-300/20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
            <Heart className="w-6 h-6 text-rose-400" fill="currentColor" />
            <h1 className="text-2xl font-bold text-rose-50 tracking-tight">
              26 Years of Love
            </h1>
            <Heart className="w-6 h-6 text-rose-400" fill="currentColor" />
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
          <div className="w-full max-w-2xl">
            {state === 'initial' || state === 'thinking' ? (
              <Card className="bg-rose-50/95 backdrop-blur-sm border-rose-200 shadow-2xl animate-fade-in">
                <CardContent className="p-8 sm:p-12 text-center space-y-8">
                  {/* Heart Icon Set */}
                  <div className="flex justify-center">
                    <div className="relative w-24 h-24 sm:w-32 sm:h-32">
                      <img
                        src="/assets/generated/heart-icons-set.dim_512x512.png"
                        alt="Hearts"
                        className="w-full h-full object-contain animate-pulse-slow"
                      />
                    </div>
                  </div>

                  {/* Main Message */}
                  <div className="space-y-4">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-rose-900 leading-tight">
                      My Dearest Ashok
                    </h2>
                    <div className="space-y-3">
                      <p className="text-xl sm:text-2xl font-medium text-rose-700 italic">
                        My beloved husband of 26 wonderful years
                      </p>
                      <p className="text-2xl sm:text-3xl font-semibold text-rose-800">
                        Will you be my Valentine?
                      </p>
                      <p className="text-lg sm:text-xl text-rose-700 max-w-lg mx-auto leading-relaxed">
                        Through 26 years of laughter, love, and countless memories, you've been my everything. This Valentine's Day, as every day, I choose you—my partner, my best friend, my forever love.
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                    <Button
                      onClick={handleYes}
                      size="lg"
                      className="bg-rose-600 hover:bg-rose-700 text-white font-bold text-xl px-12 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <Heart className="w-6 h-6 mr-2" fill="currentColor" />
                      Yes! 💕
                    </Button>
                    <Button
                      onClick={handleNo}
                      variant="outline"
                      size="lg"
                      className="border-2 border-rose-300 text-rose-700 hover:bg-rose-100 font-semibold text-lg px-8 py-6 rounded-full transition-all duration-300"
                      disabled={state === 'thinking'}
                    >
                      {state === 'thinking' ? 'Hmm...' : getNoButtonText()}
                    </Button>
                  </div>

                  {noClickCount > 0 && state === 'initial' && (
                    <p className="text-sm text-rose-600 animate-fade-in italic">
                      {noClickCount === 1 && "After 26 years, you know I'll never give up... 💝"}
                      {noClickCount === 2 && "Come on, my love, say yes! 🌹"}
                      {noClickCount === 3 && "You're making this harder than it needs to be... 💔"}
                      {noClickCount >= 4 && "26 years and counting—I'll always choose you! 💖"}
                    </p>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-rose-50/95 backdrop-blur-sm border-rose-200 shadow-2xl animate-scale-in relative overflow-hidden">
                {/* Confetti Overlay */}
                <div
                  className="absolute inset-0 opacity-30 pointer-events-none animate-confetti"
                  style={{
                    backgroundImage: 'url(/assets/generated/heart-confetti-overlay.dim_1920x1080.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />

                <CardContent className="p-8 sm:p-12 text-center space-y-8 relative z-10">
                  {/* Success Icon */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <Sparkles className="w-20 h-20 sm:w-24 sm:h-24 text-rose-500 animate-spin-slow" />
                      <Heart
                        className="absolute inset-0 m-auto w-12 h-12 sm:w-14 sm:h-14 text-rose-600 animate-pulse"
                        fill="currentColor"
                      />
                    </div>
                  </div>

                  {/* Success Message */}
                  <div className="space-y-4">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-rose-900 leading-tight animate-fade-in">
                      Forever & Always! 🎉
                    </h2>
                    <div className="space-y-3">
                      <p className="text-2xl sm:text-3xl font-semibold text-rose-800">
                        My wonderful husband said YES!
                      </p>
                      <p className="text-lg sm:text-xl text-rose-700 max-w-lg mx-auto leading-relaxed">
                        Twenty-six years of marriage, and you still make my heart skip a beat. Thank you for saying yes today, just as you did all those years ago. Here's to celebrating our enduring love this Valentine's Day and for all the years to come. 💕
                      </p>
                      <p className="text-base sm:text-lg text-rose-600 italic font-medium">
                        26 years strong, and our love story continues... 🌹✨
                      </p>
                    </div>
                  </div>

                  {/* Decorative Hearts */}
                  <div className="flex justify-center gap-3 pt-4">
                    {[...Array(5)].map((_, i) => (
                      <Heart
                        key={i}
                        className="w-6 h-6 text-rose-500 animate-bounce"
                        style={{
                          animationDelay: `${i * 0.1}s`,
                        }}
                        fill="currentColor"
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-rose-200 text-sm flex items-center justify-center gap-2 flex-wrap">
              © 2026. Built with
              <Heart className="w-4 h-4 text-rose-400 inline" fill="currentColor" />
              using
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-300 hover:text-rose-100 underline transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
