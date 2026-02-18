'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ecoAssistant, EcoAssistantOutput } from '@/ai/flows/eco-assistant-flow';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser, useFirestore, useMemoFirebase, useCollection } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Loader2, Sparkles, Home, MoreHorizontal, Paperclip, Mic, Send, Search, ArrowRight, Camera, Star, GitCompareArrows, Leaf } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

// --- Reusable Sidebar Components ---

function QuickSearchCard() {
    return (
        <Card className="bg-secondary/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Search className="h-5 w-5 text-muted-foreground" />
                    Quick Search
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form action="/search" className="relative">
                    <Input name="q" placeholder="Search eco-brands..." className="pr-12 h-11 rounded-full bg-background border-border" />
                    <Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-primary">
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}

function ScanProductCard() {
    const [gridPattern, setGridPattern] = useState<boolean[] | null>(null);

    useEffect(() => {
        // This code runs only on the client, after the initial render.
        setGridPattern(Array.from({ length: 49 }, () => Math.random() > 0.4));
    }, []); // Empty dependency array ensures this runs only once on mount.

    return (
        <Card className="bg-secondary/50">
            <CardContent className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold">Scan Product</h3>
                        <p className="text-sm text-muted-foreground max-w-[180px] mt-1">Point your camera at a barcode to see its eco-score instantly.</p>
                    </div>
                    <div className="grid grid-cols-7 gap-px w-14 h-14 p-1 bg-foreground rounded-md">
                        {/* Only render the grid on the client after mount to avoid hydration mismatch */}
                        {gridPattern && gridPattern.map((isActive, i) => (
                            <div key={i} className={cn('w-full h-full rounded-[1px]', isActive ? 'bg-background' : 'opacity-10')} />
                        ))}
                    </div>
                </div>
                <Button className="w-full mt-4 h-12" asChild>
                    <Link href="/dashboard"><Camera className="mr-2" /> Open Scanner</Link>
                </Button>
            </CardContent>
        </Card>
    )
}

interface LeaderboardEntry {
    userId: string;
    username: string;
    points: number;
    totalScans: number;
    avatar: string;
}

function LeaderboardPreviewCard() {
    const firestore = useFirestore();

    const leaderboardQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'leaderboard'), orderBy('points', 'desc'), limit(2));
    }, [firestore]);

    const { data: leaderboardData, isLoading } = useCollection<LeaderboardEntry>(leaderboardQuery);

    return (
        <Card className="bg-secondary/50">
            <CardHeader className="flex flex-row items-center justify-between pb-4">
                <CardTitle className="text-lg">Leaderboard</CardTitle>
                <Link href="/leaderboard" className="text-sm text-primary font-semibold hover:underline">View All</Link>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                     {isLoading && (
                        <>
                            <li className="flex items-center gap-4">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <Skeleton className="h-4 flex-1" />
                                <Skeleton className="h-4 w-16" />
                            </li>
                            <li className="flex items-center gap-4">
                                <Skeleton className="h-8 w-8 rounded-full" />
                                <Skeleton className="h-4 flex-1" />
                                <Skeleton className="h-4 w-16" />
                            </li>
                        </>
                    )}
                    {leaderboardData && leaderboardData.map((user, index) => (
                        <li key={user.userId} className="flex items-center gap-4">
                            <div className="flex items-center justify-center font-bold text-base h-8 w-8 rounded-full bg-background">{index + 1}</div>
                            <span className="font-semibold flex-1 truncate" title={user.username}>{user.username}</span>
                            <span className="font-bold text-primary whitespace-nowrap">{user.points.toLocaleString()} pts</span>
                        </li>
                    ))}
                    {!isLoading && leaderboardData?.length === 0 && (
                        <p className="text-sm text-center text-muted-foreground">No warriors yet.</p>
                    )}
                </ul>
            </CardContent>
        </Card>
    );
}

// --- Chat-specific Components ---

const ProductRecommendation = ({ product }: { product: any }) => (
    <div className="mt-2 bg-secondary/50 rounded-lg p-3 flex items-center gap-4 border border-border">
        <Image src={product.image} alt={product.name} width={60} height={60} className="rounded-md bg-background" data-ai-hint="laundry sheets" />
        <div>
            <h4 className="font-bold">{product.name}</h4>
            <p className="text-sm text-primary flex items-center gap-1"><Star className="h-4 w-4 fill-primary" /> {product.score} Eco-Score</p>
            <p className="text-xs text-muted-foreground">{product.description}</p>
        </div>
    </div>
);

const SuggestedActions = ({ actions, onActionClick }: { actions: string[], onActionClick: (action: string) => void }) => (
    <div className="flex flex-wrap gap-2 mt-4">
        <Button onClick={() => onActionClick('Compare brands')} variant="outline" size="sm" className="rounded-full border-border bg-secondary/50 hover:bg-secondary"><GitCompareArrows className="mr-2 h-4 w-4" /> Compare brands</Button>
        <Button onClick={() => onActionClick('Find alternatives')} variant="outline" size="sm" className="rounded-full border-border bg-secondary/50 hover:bg-secondary"><Search className="mr-2 h-4 w-4" /> Find alternatives</Button>
        <Button onClick={() => onActionClick('Eco-shipping info')} variant="outline" size="sm" className="rounded-full border-border bg-secondary/50 hover:bg-secondary"><Leaf className="mr-2 h-4 w-4" /> Eco-shipping info</Button>
    </div>
);


// --- Main Page Component ---

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
  isRich?: boolean;
  product?: {
      name: string;
      score: string;
      description: string;
      image: string;
  };
  actions?: string[];
}

const initialMessages: Message[] = [
  {
    role: 'assistant',
    content: "Hi there! I'm your Eco-Assistant. How can I help you make more sustainable choices today?",
    timestamp: '10:30 AM',
  },
  {
    role: 'user',
    content: "Can you find me some eco-friendly laundry detergents? I want something plastic-free.",
    timestamp: '10:31 AM',
  },
  {
    role: 'assistant',
    content: "Absolutely! Plastic-free laundry detergents are a great swap. Here are my top recommendations based on their environmental impact score:",
    isRich: true,
    timestamp: '10:31 AM',
    product: {
      name: 'Earth Breeze Laundry Sheets',
      score: '9.8',
      description: 'Completely plastic-free & carbon neutral shipping.',
      image: 'https://picsum.photos/seed/laundry/100/100',
    },
    actions: ['Compare brands', 'Find alternatives', 'Eco-shipping info'],
  }
];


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
        setTimeout(() => {
             const viewport = scrollAreaRef.current?.querySelector('div');
             if (viewport) {
                viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
             }
        }, 100);
    }
  }, [messages]);

  const handleSendMessage = (messageContent?: string) => {
    const text = messageContent || input;
    if (!text.trim()) return;

    const userMessage: Message = { role: 'user', content: text, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages((prev) => [...prev, userMessage]);
    if (!messageContent) setInput('');

    startTransition(async () => {
      try {
        const result: EcoAssistantOutput = await ecoAssistant({ query: text });
        const assistantMessage: Message = {
          role: 'assistant',
          content: result.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error('AI Assistant Error:', error);
        const errorMessage: Message = {
          role: 'assistant',
          content: 'Sorry, I ran into a problem. Please try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    });
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 opacity-0 animate-fade-in-up">
        <div className="grid lg:grid-cols-[350px_1fr] gap-8">
            <aside className="hidden lg:block space-y-8">
                <QuickSearchCard />
                <ScanProductCard />
                <LeaderboardPreviewCard />
            </aside>
            
            <main className="h-[85vh] min-h-[600px]">
                <div className="flex h-full flex-col rounded-2xl border bg-card shadow-sm">
                    <header className="flex items-center gap-4 border-b p-4">
                        <div className="relative">
                            <Avatar className="h-11 w-11 border-2 border-primary">
                                <AvatarFallback className="bg-primary/20">
                                    <Home className="h-6 w-6 text-primary" />
                                </AvatarFallback>
                            </Avatar>
                            <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 border-2 border-card" />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg">Eco-Assistant</h2>
                            <p className="text-sm text-green-400 flex items-center gap-1.5">
                                Online & Ready
                            </p>
                        </div>
                        <Button variant="ghost" size="icon" className="ml-auto text-muted-foreground">
                            <MoreHorizontal />
                        </Button>
                    </header>
                    
                    <ScrollArea className="flex-1" ref={scrollAreaRef}>
                        <div className="p-6 space-y-6">
                            {messages.map((message, index) => (
                                <div
                                key={index}
                                className={cn(
                                    'flex items-end gap-3',
                                    message.role === 'user' ? 'justify-end' : 'justify-start'
                                )}
                                >
                                {message.role === 'assistant' && (
                                    <Avatar className="h-9 w-9 border-2 border-secondary">
                                      <AvatarFallback className="bg-secondary">
                                          <Sparkles className="h-5 w-5" />
                                      </AvatarFallback>
                                    </Avatar>
                                )}
                                <div
                                    className={cn(
                                    'max-w-xl rounded-2xl p-4',
                                    message.role === 'user'
                                        ? 'bg-primary text-primary-foreground rounded-br-none'
                                        : 'bg-secondary rounded-bl-none'
                                    )}
                                >
                                    <p className="text-sm leading-relaxed">{message.content}</p>
                                    {message.isRich && message.product && <ProductRecommendation product={message.product} />}
                                    {message.isRich && message.actions && <SuggestedActions actions={message.actions} onActionClick={(action) => handleSendMessage(action)} />}
                                    {message.timestamp && <p className="text-xs mt-2 opacity-60 text-right">{message.timestamp}</p>}
                                </div>
                                {message.role === 'user' && (
                                    <Avatar className="h-9 w-9">
                                      <AvatarImage src={user?.photoURL ?? undefined} />
                                      <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
                                    </Avatar>
                                )}
                                </div>
                            ))}
                            {isPending && (
                                <div className="flex items-end gap-3 justify-start">
                                    <Avatar className="h-9 w-9 border-2 border-secondary">
                                      <AvatarFallback className="bg-secondary">
                                          <Sparkles />
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="max-w-md rounded-2xl p-4 bg-secondary flex items-center">
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    </div>
                                </div>
                            )}
                        </div>
                    </ScrollArea>
                    <div className="border-t p-4 bg-card rounded-b-2xl">
                        <div className="relative flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                                <Paperclip className="h-5 w-5" />
                            </Button>
                            <Input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && !isPending && handleSendMessage()}
                                placeholder="Ask your eco-question here..."
                                className="flex-1 rounded-full bg-background border-border h-12 px-5 pr-12 focus-visible:ring-primary"
                                disabled={isPending}
                            />
                            <Button variant="ghost" size="icon" className="absolute right-[68px] text-muted-foreground hover:text-foreground">
                                <Mic className="h-5 w-5" />
                            </Button>
                            <Button
                                type="submit"
                                size="icon"
                                className="rounded-full bg-primary h-10 w-10 shrink-0"
                                onClick={() => handleSendMessage()}
                                disabled={isPending}
                            >
                                <Send className="h-5 w-5" />
                                <span className="sr-only">Send</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
  );
}
