'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { ecoAssistant, EcoAssistantOutput } from '@/ai/flows/eco-assistant-flow';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/firebase';
import { 
  Loader2, 
  Sparkles, 
  History, 
  Leaf, 
  Recycle, 
  Lightbulb, 
  Share, 
  MoreHorizontal, 
  Camera, 
  Mic, 
  Send,
  Droplet,
  Cloud,
  Settings,
  MicOff
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

// --- Types ---

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isRich?: boolean;
  richData?: {
    type: 'comparison';
    items: Array<{
      label: string;
      value: string;
      sub: string;
      icon: any;
      color: string;
    }>;
  };
}

interface HistoryItem {
  id: string;
  date: string;
  title: string;
}

// --- Initial Data ---

const initialMessages: Message[] = [
  {
    role: 'assistant',
    content: "Hello! I'm your Ecosnap guide. I can help you understand the environmental footprint of your purchases or find more sustainable alternatives. \n\nWhat's on your mind today? You can try asking about a specific material or scan a product barcode to get started.",
  }
];

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([
    { id: '1', date: 'Yesterday', title: 'Coffee pods impact study' },
    { id: '2', date: 'Oct 24, 2023', title: 'Sustainable fashion brands' }
  ]);
  const [isPending, startTransition] = useTransition();
  const [isListening, setIsListening] = useState(false);
  const { user } = useUser();
  const { toast } = useToast();
  
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }
    }
  }, [messages, isPending]);

  // Speech Recognition Setup
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        toast({
          variant: 'destructive',
          title: 'Speech Error',
          description: 'Could not capture audio. Please try typing.',
        });
      };

      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, [toast]);

  const handleSendMessage = (messageContent?: string) => {
    const text = messageContent || input;
    if (!text.trim() || isPending) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    
    // Add to history if it's the first user message of the session
    if (messages.length === 1) {
        const newHistory: HistoryItem = {
            id: Date.now().toString(),
            date: 'Just now',
            title: text.length > 30 ? text.substring(0, 30) + '...' : text
        };
        setHistoryItems(prev => [newHistory, ...prev]);
    }

    if (!messageContent) setInput('');

    startTransition(async () => {
      try {
        const result: EcoAssistantOutput = await ecoAssistant({ query: text });
        
        // Check for specific keywords to show rich UI (mocking rich detection logic)
        let richData: Message['richData'] | undefined = undefined;
        if (text.toLowerCase().includes('milk') || text.toLowerCase().includes('compare')) {
            richData = {
                type: 'comparison',
                items: [
                    { label: 'Water Usage', value: '80% Less', sub: 'Resource Efficiency', icon: Droplet, color: 'text-ecosnap-green' },
                    { label: 'Carbon footprint', value: 'Minimal', sub: 'Low Emissions', icon: Cloud, color: 'text-ecosnap-purple' }
                ]
            };
        }

        const assistantMessage: Message = {
          role: 'assistant',
          content: result.response,
          isRich: !!richData,
          richData: richData
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error('AI Assistant Error:', error);
        const errorMessage: Message = {
          role: 'assistant',
          content: 'Sorry, I encountered an error processing that request. Please try again.',
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    });
  };

  const toggleMic = () => {
    if (!recognitionRef.current) {
        toast({
            title: "Not Supported",
            description: "Speech recognition is not supported in this browser."
        });
        return;
    }

    if (isListening) {
        recognitionRef.current.stop();
    } else {
        setIsListening(true);
        recognitionRef.current.start();
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
        toast({
            title: "Image Uploaded",
            description: "Analyzing image sustainability features...",
        });
        handleSendMessage(`I've uploaded an image of a product. Can you tell me if it looks eco-friendly? (Simulated visual scan)`);
    }
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name[0];
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] w-full flex-col relative overflow-hidden bg-background dark:bg-ecosnap-forest">
        {/* Background Atmospheric Effects */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.1] bg-forest-texture -z-10 hidden dark:block" />
        <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-ecosnap-green/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-ecosnap-purple/5 rounded-full blur-[100px] pointer-events-none -z-10" />

        <main className="flex-1 flex w-full max-w-7xl mx-auto px-4 sm:px-6 pb-6 overflow-hidden relative z-10 gap-6">
            {/* Left Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 flex-shrink-0 gap-6 overflow-y-auto chat-scroll pr-2 animate-fade-in-up">
                <div className="glass-card-muted rounded-[32px] p-6 border border-border dark:border-white/5 bg-secondary/50 dark:bg-white/5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground dark:text-ecosnap-text-muted mb-6">Quick Guidance</h3>
                    <div className="space-y-3">
                        {[
                            { icon: Leaf, label: "What is an Eco-Score?", query: "Can you explain what an Eco-Score is and how it is calculated?", color: "text-ecosnap-green" },
                            { icon: Recycle, label: "How to recycle plastic?", query: "What are the best practices for recycling different types of plastic?", color: "text-ecosnap-pink" },
                            { icon: Lightbulb, label: "Ethical alternatives", query: "Can you suggest some ethical alternatives to common household products?", color: "text-ecosnap-purple" }
                        ].map((item, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleSendMessage(item.query)}
                                className="w-full text-left p-3 rounded-2xl bg-background dark:bg-white/5 hover:bg-muted dark:hover:bg-white/10 transition-all border border-border dark:border-white/5 flex items-center gap-3 group"
                            >
                                <item.icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", item.color)} />
                                <span className="text-sm text-foreground dark:text-ecosnap-off-white font-medium">{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="glass-card-muted rounded-[32px] p-6 flex-1 border border-border dark:border-white/5 bg-secondary/50 dark:bg-white/5">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground dark:text-ecosnap-text-muted">History</h3>
                        <History className="h-4 w-4 text-muted-foreground dark:text-ecosnap-text-muted cursor-pointer hover:text-foreground dark:hover:text-white transition-colors" />
                    </div>
                    <div className="space-y-6">
                        {historyItems.map((item) => (
                            <div key={item.id} className="group cursor-pointer">
                                <div className="text-[10px] font-bold text-muted-foreground dark:text-ecosnap-text-muted mb-1 uppercase tracking-wider">{item.date}</div>
                                <div className="text-sm text-foreground/70 dark:text-white/70 group-hover:text-foreground dark:group-hover:text-white truncate transition-colors">{item.title}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Chat Section */}
            <section className="flex-1 flex flex-col glass-card rounded-[40px] overflow-hidden border-border dark:border-white/10 shadow-2xl relative animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {/* Chat Header */}
                <div className="px-8 py-5 border-b border-border dark:border-white/10 flex items-center justify-between bg-background/50 dark:bg-white/5 backdrop-blur-md z-20">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary-gradient flex items-center justify-center text-white shadow-lg shadow-pink-900/20">
                            <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="font-bold text-foreground dark:text-white text-lg">Ecosnap Assistant</h2>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-ecosnap-green animate-pulse"></span>
                                <span className="text-[10px] font-bold text-muted-foreground dark:text-ecosnap-text-muted uppercase tracking-wider">Ready to guide you</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-muted-foreground dark:text-ecosnap-text-muted hover:text-foreground dark:hover:text-white hover:bg-muted dark:hover:bg-white/5 rounded-full">
                            <Share className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-muted-foreground dark:text-ecosnap-text-muted hover:text-foreground dark:hover:text-white hover:bg-muted dark:hover:bg-white/5 rounded-full">
                            <MoreHorizontal className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                {/* Messages Container */}
                <ScrollArea className="flex-1" ref={scrollAreaRef}>
                    <div className="p-8 space-y-10">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={cn(
                                    'flex gap-4',
                                    message.role === 'user' ? 'flex-row-reverse' : 'max-w-3xl'
                                )}
                            >
                                {message.role === 'assistant' && (
                                    <div className="w-8 h-8 rounded-full bg-ecosnap-purple/20 flex-shrink-0 flex items-center justify-center text-ecosnap-purple mt-1 border border-ecosnap-purple/30">
                                        <Sparkles className="h-4 w-4" />
                                    </div>
                                )}
                                
                                <div className={cn(
                                    "space-y-4",
                                    message.role === 'user' ? "max-w-xl" : "w-full"
                                )}>
                                    <div className={cn(
                                        "p-6 rounded-3xl border transition-all duration-300 shadow-sm",
                                        message.role === 'user' 
                                            ? "bg-ecosnap-pink/10 border-ecosnap-pink/20 rounded-tr-none text-right" 
                                            : "glass-card-muted border-border dark:border-white/10 bg-secondary/30 dark:bg-white/5 rounded-tl-none"
                                    )}>
                                        <p className="text-foreground dark:text-ecosnap-off-white leading-relaxed text-sm md:text-base whitespace-pre-wrap">
                                            {message.content}
                                        </p>

                                        {message.isRich && message.richData && message.richData.type === 'comparison' && (
                                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {message.richData.items.map((item, i) => (
                                                    <div key={i} className="bg-background dark:bg-white/5 p-4 rounded-2xl border border-border dark:border-white/10 hover:bg-muted dark:hover:bg-white/10 transition-colors group">
                                                        <div className={cn("flex items-center gap-2 mb-2", item.color)}>
                                                            <item.icon className="h-4 w-4" />
                                                            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                                                        </div>
                                                        <p className="text-xl font-headline font-bold text-foreground dark:text-white group-hover:scale-105 transition-transform origin-left">{item.value}</p>
                                                        <p className="text-[10px] text-muted-foreground dark:text-ecosnap-text-muted mt-1 uppercase tracking-tight">{item.sub}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {message.role === 'assistant' && index === 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {["Is bamboo sustainable?", "Top 5 eco snacks", "How to compost?"].map((q) => (
                                                <button 
                                                    key={q}
                                                    onClick={() => handleSendMessage(q)}
                                                    className="px-4 py-2 rounded-full border border-border dark:border-white/10 text-[10px] font-bold uppercase tracking-wider text-muted-foreground dark:text-ecosnap-text-muted hover:text-foreground dark:hover:text-white bg-secondary/50 dark:bg-white/5 hover:bg-muted dark:hover:bg-white/10 hover:border-ecosnap-pink/30 transition-all"
                                                >
                                                    "{q}"
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {message.role === 'user' && (
                                    <Avatar className="w-8 h-8 rounded-full flex-shrink-0 mt-1 ring-1 ring-border dark:ring-white/10">
                                        <AvatarImage src={user?.photoURL ?? undefined} />
                                        <AvatarFallback className="bg-ecosnap-pink/20 text-ecosnap-pink text-[10px] font-bold">
                                            {getInitials(user?.displayName)}
                                        </AvatarFallback>
                                    </Avatar>
                                )}
                            </div>
                        ))}
                        
                        {isPending && (
                            <div className="flex gap-4 max-w-3xl animate-pulse">
                                <div className="w-8 h-8 rounded-full bg-ecosnap-purple/20 flex-shrink-0 flex items-center justify-center text-ecosnap-purple mt-1 border border-ecosnap-purple/30">
                                    <Sparkles className="h-4 w-4" />
                                </div>
                                <div className="glass-card-muted p-6 rounded-3xl rounded-tl-none border border-border dark:border-white/10 bg-secondary/30 dark:bg-white/5 flex items-center gap-3">
                                    <Loader2 className="h-4 w-4 animate-spin text-ecosnap-purple" />
                                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground dark:text-ecosnap-text-muted">Eco Assistant is thinking...</span>
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>

                {/* Input Area */}
                <div className="p-8 pt-2 bg-gradient-to-t from-background dark:from-ecosnap-forest to-transparent relative z-20">
                    <div className="relative max-w-4xl mx-auto group">
                        {/* Focus Glow */}
                        <div className="absolute -inset-1 bg-primary-gradient rounded-full blur opacity-10 group-focus-within:opacity-25 transition duration-500"></div>
                        
                        <div className="relative flex items-center bg-secondary dark:bg-ecosnap-teal-dark border border-border dark:border-white/10 rounded-full p-2 pl-6 focus-within:border-ecosnap-pink/50 focus-within:ring-1 focus-within:ring-ecosnap-pink/20 transition-all shadow-2xl">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                className="flex-1 bg-transparent border-none text-foreground dark:text-ecosnap-off-white placeholder:text-muted-foreground dark:placeholder:text-ecosnap-text-muted focus:ring-0 text-base py-3"
                                placeholder={isListening ? "Listening..." : "Ask Ecosnap AI anything about sustainability..."}
                                disabled={isPending}
                            />
                            
                            <div className="flex items-center gap-1 pr-2">
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={handleCameraClick}
                                    className="text-muted-foreground dark:text-ecosnap-text-muted hover:text-foreground dark:hover:text-white hover:bg-muted dark:hover:bg-white/5 rounded-full h-10 w-10"
                                >
                                    <Camera className="h-5 w-5" />
                                </Button>
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    onClick={toggleMic}
                                    className={cn(
                                        "rounded-full h-10 w-10 transition-colors",
                                        isListening ? "bg-ecosnap-pink/20 text-ecosnap-pink" : "text-muted-foreground dark:text-ecosnap-text-muted hover:text-foreground dark:hover:text-white hover:bg-muted dark:hover:bg-white/5"
                                    )}
                                >
                                    {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                                </Button>
                                <Button 
                                    onClick={() => handleSendMessage()}
                                    disabled={!input.trim() || isPending}
                                    className="bg-primary-gradient text-white h-11 w-11 rounded-full hover:scale-105 transition-all flex items-center justify-center shadow-lg shadow-pink-900/40 p-0"
                                >
                                    {isPending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                                </Button>
                            </div>
                        </div>
                    </div>
                    <p className="text-center text-[9px] font-bold text-muted-foreground dark:text-ecosnap-text-muted mt-4 uppercase tracking-[0.3em] opacity-60">
                        Eco Assistant is evolving. Accuracy helps us grow.
                    </p>
                </div>
            </section>
        </main>
    </div>
  );
}
