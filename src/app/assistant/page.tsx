'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ecoAssistant, EcoAssistantOutput } from '@/ai/flows/eco-assistant-flow';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/firebase';
import { 
  Loader2, 
  Sparkles, 
  Settings, 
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
  Cloud
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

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

// --- Initial Data ---

const initialMessages: Message[] = [
  {
    role: 'assistant',
    content: "Hello! I'm your Ecosnap guide. I can help you understand the environmental footprint of your purchases or find more sustainable alternatives. \n\nWhat's on your mind today? You can try asking about a specific material or scan a product barcode to get started.",
  },
  {
    role: 'user',
    content: "Is this oat milk brand better for the planet than almond milk? I just scanned it in the app.",
  },
  {
    role: 'assistant',
    content: "Great question! Based on my analysis, oat milk generally has a lower environmental impact compared to almond milk. Here's why:",
    isRich: true,
    richData: {
      type: 'comparison',
      items: [
        { label: 'Water Usage', value: '80% Less', sub: 'Compared to almonds', icon: Droplet, color: 'text-ecosnap-green' },
        { label: 'Carbon footprint', value: 'Minimal', sub: 'Low production emissions', icon: Cloud, color: 'text-ecosnap-purple' }
      ]
    }
  }
];

// --- Sub-components ---

function SidebarButton({ icon: Icon, label, colorClass }: { icon: any, label: string, colorClass: string }) {
    return (
        <button className="w-full text-left p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 flex items-center gap-3 group">
            <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", colorClass)} />
            <span className="text-sm text-ecosnap-off-white font-medium">{label}</span>
        </button>
    );
}

const getInitials = (name: string | null | undefined) => {
  if (!name) return 'U';
  const names = name.split(' ');
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`;
  }
  return name[0];
};

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const { user } = useUser();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
        }
    }
  }, [messages]);

  const handleSendMessage = (messageContent?: string) => {
    const text = messageContent || input;
    if (!text.trim() || isPending) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMessage]);
    if (!messageContent) setInput('');

    startTransition(async () => {
      try {
        const result: EcoAssistantOutput = await ecoAssistant({ query: text });
        const assistantMessage: Message = {
          role: 'assistant',
          content: result.response,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error('AI Assistant Error:', error);
        const errorMessage: Message = {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    });
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] w-full flex-col relative overflow-hidden">
        {/* Background Atmospheric Effects */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.1] bg-forest-texture -z-10" />
        <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-ecosnap-green/5 rounded-full blur-[120px] pointer-events-none -z-10" />
        <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-ecosnap-purple/5 rounded-full blur-[100px] pointer-events-none -z-10" />

        <main className="flex-1 flex w-full max-w-7xl mx-auto px-4 sm:px-6 pb-6 overflow-hidden relative z-10 gap-6">
            {/* Left Sidebar */}
            <aside className="hidden lg:flex flex-col w-72 flex-shrink-0 gap-6 overflow-y-auto chat-scroll pr-2 animate-fade-in-up">
                <div className="glass-card-muted rounded-[32px] p-6 border border-white/5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ecosnap-text-muted mb-6">Quick Guidance</h3>
                    <div className="space-y-3">
                        <SidebarButton icon={Leaf} label="What is an Eco-Score?" colorClass="text-ecosnap-green" />
                        <SidebarButton icon={Recycle} label="How to recycle plastic?" colorClass="text-ecosnap-pink" />
                        <SidebarButton icon={Lightbulb} label="Ethical alternatives" colorClass="text-ecosnap-purple" />
                    </div>
                </div>
                
                <div className="glass-card-muted rounded-[32px] p-6 flex-1 border border-white/5">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-ecosnap-text-muted">History</h3>
                        <History className="h-4 w-4 text-ecosnap-text-muted cursor-pointer hover:text-white transition-colors" />
                    </div>
                    <div className="space-y-6">
                        {[
                            { date: 'Yesterday', title: 'Coffee pods impact study...' },
                            { date: 'Oct 24, 2023', title: 'Sustainable fashion brands list' },
                            { date: 'Oct 20, 2023', title: 'Understanding carbon credits' },
                            { date: 'Oct 18, 2023', title: 'Biodegradable soap options' }
                        ].map((item, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="text-[10px] font-bold text-ecosnap-text-muted mb-1 uppercase tracking-wider">{item.date}</div>
                                <div className="text-sm text-white/70 group-hover:text-white truncate transition-colors">{item.title}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Chat Section */}
            <section className="flex-1 flex flex-col glass-card rounded-[40px] overflow-hidden border-white/10 shadow-2xl relative animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                {/* Chat Header */}
                <div className="px-8 py-5 border-b border-white/10 flex items-center justify-between bg-white/5 backdrop-blur-md z-20">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary-gradient flex items-center justify-center text-white shadow-lg shadow-pink-900/20">
                            <Sparkles className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="font-bold text-white text-lg">Ecosnap Assistant</h2>
                            <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-ecosnap-green animate-pulse"></span>
                                <span className="text-[10px] font-bold text-ecosnap-text-muted uppercase tracking-wider">Ready to guide you</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="text-ecosnap-text-muted hover:text-white hover:bg-white/5 rounded-full">
                            <Share className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-ecosnap-text-muted hover:text-white hover:bg-white/5 rounded-full">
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
                                        "p-6 rounded-3xl border transition-all duration-300",
                                        message.role === 'user' 
                                            ? "bg-ecosnap-pink/10 border-ecosnap-pink/20 rounded-tr-none text-right" 
                                            : "glass-card-muted border-white/10 rounded-tl-none"
                                    )}>
                                        <p className="text-ecosnap-off-white leading-relaxed text-sm md:text-base whitespace-pre-wrap">
                                            {message.content}
                                        </p>

                                        {message.isRich && message.richData && message.richData.type === 'comparison' && (
                                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                {message.richData.items.map((item, i) => (
                                                    <div key={i} className="bg-white/5 p-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors group">
                                                        <div className={cn("flex items-center gap-2 mb-2", item.color)}>
                                                            <item.icon className="h-4 w-4" />
                                                            <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                                                        </div>
                                                        <p className="text-xl font-headline font-bold text-white group-hover:scale-105 transition-transform origin-left">{item.value}</p>
                                                        <p className="text-[10px] text-ecosnap-text-muted mt-1 uppercase tracking-tight">{item.sub}</p>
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
                                                    className="px-4 py-2 rounded-full glass-card-muted border border-white/10 text-[10px] font-bold uppercase tracking-wider text-ecosnap-text-muted hover:text-white hover:bg-white/10 hover:border-ecosnap-pink/30 transition-all"
                                                >
                                                    "{q}"
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {message.role === 'user' && (
                                    <Avatar className="w-8 h-8 rounded-full flex-shrink-0 mt-1 ring-1 ring-white/10">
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
                                <div className="glass-card-muted p-6 rounded-3xl rounded-tl-none border border-white/10 flex items-center gap-3">
                                    <Loader2 className="h-4 w-4 animate-spin text-ecosnap-purple" />
                                    <span className="text-xs font-bold uppercase tracking-widest text-ecosnap-text-muted">Eco Assistant is thinking...</span>
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>

                {/* Input Area */}
                <div className="p-8 pt-2 bg-gradient-to-t from-ecosnap-forest to-transparent relative z-20">
                    <div className="relative max-w-4xl mx-auto group">
                        {/* Focus Glow */}
                        <div className="absolute -inset-1 bg-primary-gradient rounded-full blur opacity-10 group-focus-within:opacity-25 transition duration-500"></div>
                        
                        <div className="relative flex items-center bg-ecosnap-teal-dark border border-white/10 rounded-full p-2 pl-6 focus-within:border-ecosnap-pink/50 focus-within:ring-1 focus-within:ring-ecosnap-pink/20 transition-all shadow-2xl">
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                className="flex-1 bg-transparent border-none text-ecosnap-off-white placeholder:text-ecosnap-text-muted focus:ring-0 text-base py-3"
                                placeholder="Ask Ecosnap AI anything about sustainability..."
                                disabled={isPending}
                            />
                            
                            <div className="flex items-center gap-1 pr-2">
                                <Button variant="ghost" size="icon" className="text-ecosnap-text-muted hover:text-white hover:bg-white/5 rounded-full h-10 w-10">
                                    <Camera className="h-5 w-5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-ecosnap-text-muted hover:text-white hover:bg-white/5 rounded-full h-10 w-10">
                                    <Mic className="h-5 w-5" />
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
                    <p className="text-center text-[9px] font-bold text-ecosnap-text-muted mt-4 uppercase tracking-[0.3em] opacity-60">
                        Eco Assistant is evolving. Accuracy helps us grow.
                    </p>
                </div>
            </section>
        </main>
    </div>
  );
}
