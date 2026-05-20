import { motion, AnimatePresence } from 'motion/react';
import { Mic, Sparkles, X, Volume2, MicOff } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { kpis } from '../data';
import { cn } from '../utils';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function BelaAssistant({ setActiveMenu, userName }: { setActiveMenu?: (menu: string) => void, userName?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [assistantState, setAssistantState] = useState<'idle' | 'listening' | 'speaking'>('idle');
  const [transcript, setTranscript] = useState("");
  const [isAwake, setIsAwake] = useState(false); // Tap to talk state

  const recognitionRef = useRef<any>(null);
  const isSpeakingRef = useRef<boolean>(false);
  const isAwakeRef = useRef<boolean>(true);

  // Sync isAwake to ref
  useEffect(() => {
    isAwakeRef.current = isAwake;
  }, [isAwake]);

  const speak = useCallback((text: string) => {
    setIsOpen(true);
    setAssistantState('speaking');
    setTranscript(text);
    isSpeakingRef.current = true;
    
    if (recognitionRef.current) {
      try { recognitionRef.current.abort(); } catch(e) {}
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Ensure we load voices
    const setVoiceAndSpeak = () => {
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google UK English Female') || v.name.includes('Zira') || v.name.includes('Samantha') || v.name.includes('Victoria') || v.name.includes('Karen'));
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }
      
      utterance.onend = () => {
        isSpeakingRef.current = false;
        
        if (isAwakeRef.current) {
          setAssistantState('idle');
          if (text !== "I'm listening." && text !== "Voice assistant muted." && text !== "Switching to standby mode. Click the microphone to wake me up.") {
            // Speak "I'm listening" again after answering, to continue the conversation cycle
            speak("I'm listening.");
          } else {
            setTranscript("I'm listening...");
            if (recognitionRef.current) {
              try { recognitionRef.current.start(); } catch(e) { console.log(e); }
            }
          }
        } else {
          setAssistantState('idle');
          setTimeout(() => setIsOpen(false), 3000);
        }
      };
      
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
    } else {
      setVoiceAndSpeak();
    }
  }, []);

  const processCommand = useCallback((command: string) => {

    const lowerCmd = command.toLowerCase();
    console.log("Voice Command Recognized:", lowerCmd);
    
    // Check if command is intended for Bela (simple heuristic)
    if (!lowerCmd.includes('bela') && !lowerCmd.includes('bella') && !isOpen && !lowerCmd.includes('dashboard') && !lowerCmd.includes('analytics')) {
        return; 
    }

    setAssistantState('processing');

    setTimeout(() => {
	  if (lowerCmd.includes('stop listening') || lowerCmd.includes('mute') || lowerCmd.includes('standby')) {
		speak("Switching to standby mode. Click the microphone to wake me up.");
		setIsAwake(false);
		return;
	  }

	  if (lowerCmd.includes('wake up') || lowerCmd.includes('start listening')) {
		speak("I'm awake and ready to help.");
		setIsAwake(true);
		return;
	  }

	  if (!isAwakeRef.current && !lowerCmd.includes('wake up')) {
        setAssistantState('idle');
		return; // Ignore if asleep
	  }

      const executeCommand = () => {
        if (lowerCmd.includes('likes') || lowerCmd.includes('like')) {
          const likesKPI = kpis.find(k => k.title === "Total Likes");
          if (likesKPI) { speak(`You have a total of ${likesKPI.value} likes.`); return true; }
        }

        if (lowerCmd.includes('comments') || lowerCmd.includes('comment')) {
          const kpi = kpis.find(k => k.title.includes("Comments"));
          if (kpi) { speak(`You have a total of ${kpi.value} comments.`); return true; }
        }

        if (lowerCmd.includes('shares') || lowerCmd.includes('share')) {
           const kpi = kpis.find(k => k.title.includes("Shares"));
           if (kpi) { speak(`You have a total of ${kpi.value} shares.`); return true; }
        }

        if (lowerCmd.includes('engagement rate')) {
           const kpi = kpis.find(k => k.title.includes("Engagement Rate"));
           if (kpi) { speak(`Your engagement rate is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('total reach') || lowerCmd.includes('reach')) {
           const kpi = kpis.find(k => k.title.includes("Reach"));
           if (kpi) { speak(`Your total reach is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('total impression') || lowerCmd.includes('impressions')) {
           const kpi = kpis.find(k => k.title.includes("Impressions"));
           if (kpi) { speak(`You have a total of ${kpi.value} impressions.`); return true; }
        }

        if (lowerCmd.includes('best posting time')) {
           const kpi = kpis.find(k => k.title.includes("Best Posting Time"));
           if (kpi) { speak(`The best posting time for your audience is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('avg engagement') || lowerCmd.includes('average engagement')) {
           const kpi = kpis.find(k => k.title.includes("Avg Engagement"));
           if (kpi) { speak(`Your average engagement is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('monthly growth')) {
           const kpi = kpis.find(k => k.title.includes("Monthly Growth"));
           if (kpi) { speak(`Your monthly growth is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('followers growth')) {
           const kpi = kpis.find(k => k.title.includes("Followers Growth"));
           if (kpi) { speak(`Your followers growth is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('top platform')) {
           const kpi = kpis.find(k => k.title.includes("Top Platform"));
           if (kpi) { speak(`Your top platform is ${kpi.value}.`); return true; }
        }

        if (lowerCmd.includes('audience') || lowerCmd.includes('follower') || lowerCmd.includes('growth') || lowerCmd.includes('graph')) {
          speak("Opening audience insights.");
          if (setActiveMenu) setActiveMenu('Audience');
          return true;
        }

        if (lowerCmd.includes('dashboard') || lowerCmd.includes('home')) {
          speak("Taking you to the main dashboard.");
          if (setActiveMenu) setActiveMenu('Dashboard');
          return true;
        }

        if (lowerCmd.includes('content') || lowerCmd.includes('post') || lowerCmd.includes('reels') || lowerCmd.includes('video') || lowerCmd.includes('heatmap') || lowerCmd.includes('top content') || lowerCmd.includes('pie chart')) {
          speak("Loading content performance analysis.");
          if (setActiveMenu) setActiveMenu('Content');
          return true;
        }

        if (lowerCmd.includes('analytics') || lowerCmd.includes('performance') || lowerCmd.includes('trends') || lowerCmd.includes('compare') || lowerCmd.includes('recommendation') || lowerCmd.includes('smart') || lowerCmd.includes('weekly')) {
          speak("Navigating to the analytics view.");
          if (setActiveMenu) setActiveMenu('Analytics');
          return true;
        }

        if (lowerCmd.includes('upload') || lowerCmd.includes('dataset') || lowerCmd.includes('csv')) {
          speak("Bringing up the dataset upload module.");
          if (setActiveMenu) setActiveMenu('Dashboard');
          return true;
        }
        
        if (lowerCmd.includes('thank you') || lowerCmd.includes('thanks')) {
          speak("You're very welcome! Let me know if you need anything else.");
          return true;
        }

        return false;
      };

      if (!executeCommand() && isOpen) {
        const flattened = lowerCmd.replace(/[^a-z]/g, '');
        const isJustCalling = ['bela', 'bella', 'heybela', 'hibela', 'hellobela', 'haibela'].includes(flattened);
        if (isJustCalling) {
          speak("Ha haan?");
        } else {
          speak("I didn't quite catch that. Could you repeat?");
        }
      }
    }, 600);

  }, [speak, setActiveMenu, isOpen, isAwake]);

  // Event listener for external components to trigger Bela voice
  useEffect(() => {
    const handleSpeakEvent = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        speak(customEvent.detail);
      }
    };
    window.addEventListener('bela-speak', handleSpeakEvent);
    return () => window.removeEventListener('bela-speak', handleSpeakEvent);
  }, [speak]);

  // Initial Greeting
  useEffect(() => {
    if (userName && !recognitionRef.current) {
      const greeting = `Hey ${userName.split(' ')[0]}, welcome to SocialFlow. I'm Bela, your AI assistant.`;
      speak(greeting);
    }
  }, [userName, speak]);

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      console.log('Speech recognition started');
    };

    recognition.onresult = (event: any) => {
      const current = event.resultIndex;
      const resultTranscript = event.results[current][0].transcript;
      setTranscript(`"${resultTranscript}"`);
      processCommand(resultTranscript);
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'aborted' || event.error === 'no-speech') {
        // Just return, keep awake if it was awake
        return;
      }
      if (event.error === 'network') {
        console.warn("Speech recognition network error. It will auto-restart.");
        return;
      }
      console.error("Speech recognition error:", event.error);
      if (event.error === 'not-allowed') {
        setIsAwake(false);
        setAssistantState('idle');
      }
    };

    recognition.onend = () => {
      // Auto-restart if we are supposed to be awake and not currently speaking
      if (isAwake && !isSpeakingRef.current) {
        try {
           recognition.start();
        } catch(e) {
           console.log("Could not restart immediately");
        }
      } else if (!isAwake) {
         setAssistantState('idle');
      }
    };

    if (isAwake) {
      try {
        recognition.start();
        console.log("Started recognition automatically");
      } catch (err) {
        console.log("Could not auto-start voice due to browser policies:", err);
      }
    }

    return () => {
      recognition.stop();
    };
  }, [isAwake, processCommand]);

  const toggleRecording = () => {
    if (isAwake) {
      setIsAwake(false);
      speak("Voice assistant muted.");
      if (recognitionRef.current) recognitionRef.current.stop();
    } else {
      setIsAwake(true);
      speak("I'm listening.");
      if (recognitionRef.current) {
         try { recognitionRef.current.start(); } catch(e) {}
      }
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className="bg-white rounded-xl shadow-xl border border-stone-100 p-6 w-80 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-emerald-600 font-semibold">
                  <Sparkles className="w-5 h-5" />
                  Bela AI Assistant
                </div>
                <button onClick={() => setIsOpen(false)} className="text-stone-400 hover:text-stone-600">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="h-32 bg-stone-50 rounded-xl p-4 flex flex-col items-center justify-center relative overflow-hidden text-center">
                {assistantState === 'speaking' ? (
                  <>
                    <motion.div 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute w-24 h-24 bg-emerald-500 rounded-full blur-2xl"
                    />
                    <Volume2 className="w-8 h-8 text-emerald-600 z-10 mb-2 animate-pulse" />
                    <p className="z-10 text-center text-sm font-medium text-stone-700">{transcript}</p>
                  </>
                ) : isAwake ? (
                  <>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute w-16 h-16 bg-emerald-300 rounded-full blur-xl z-0"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="z-10 mb-2"
                    >
                      <Mic className="w-8 h-8 text-emerald-600" />
                    </motion.div>
                    <p className="z-10 text-center text-[11px] font-bold uppercase tracking-wider text-emerald-500">
                      {assistantState === 'processing' ? 'Processing...' : 'Listening...'}
                    </p>
                    {transcript && <p className="z-10 text-center text-xs mt-2 text-stone-500 italic max-w-[200px] truncate">{transcript}</p>}
                  </>
                ) : (
                  <>
                    <MicOff className="w-6 h-6 text-stone-300 z-10 mb-2" />
                    <p className="text-center text-stone-500 text-sm">
                      Muted. Tap the mic to wake me up.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={toggleRecording}
          className={cn(
            "p-4 rounded-full text-white shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center",
            isAwake 
                ? assistantState === 'speaking' 
                     ? "bg-emerald-500 animate-bounce outline outline-4 outline-emerald-200" 
                     : "bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.5)] outline outline-2 outline-emerald-400/50"
                : "bg-stone-400 text-stone-100"
          )}
        >
          {isAwake ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
        </button>
      </div>
    </>
  );
}
