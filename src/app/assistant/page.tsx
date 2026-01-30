'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { ecoAssistant, EcoAssistantOutput } from '@/ai/flows/eco-assistant-flow';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useUser } from '@/firebase';
import { Loader2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  role: 'user' | 'assistant';
  content: string;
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
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const { user } = useUser();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        // A bit of a hack to scroll to the bottom.
        // scrollAreaRef.current.scrollTo(0, scrollAreaRef.current.scrollHeight);
        setTimeout(() => {
             const viewport = scrollAreaRef.current?.querySelector('div');
             if (viewport) {
                viewport.scrollTo({ top: viewport.scrollHeight, behavior: 'smooth' });
             }
        }, 100);
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    startTransition(async () => {
      try {
        const result: EcoAssistantOutput = await ecoAssistant({ query: input });
        const assistantMessage: Message = {
          role: 'assistant',
          content: result.response,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (error) {
        console.error('AI Assistant Error:', error);
        const errorMessage: Message = {
          role: 'assistant',
          content: 'Sorry, I ran into a problem. Please try again.',
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    });
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 opacity-0 animate-fade-in-up">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Eco Assistant
        </h1>
        <p className="text-lg text-muted-foreground">
          Ask me anything about sustainability and eco-friendly living.
        </p>
      </div>

      <div className="mt-8 flex h-[70vh] min-h-[500px] flex-col rounded-2xl border bg-card shadow-sm opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
            <div className="p-6 space-y-6">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground pt-16">
                        <Sparkles className="h-16 w-16 mb-4" />
                        <h3 className="text-lg font-semibold">Welcome to your Eco Assistant!</h3>
                        <p>You can ask questions like:</p>
                        <ul className="mt-2 text-sm list-disc list-inside">
                            <li>"How can I reduce plastic waste in my kitchen?"</li>
                            <li>"What's the difference between compostable and biodegradable?"</li>
                            <li>"Give me tips for sustainable fashion."</li>
                        </ul>
                    </div>
                )}
                {messages.map((message, index) => (
                    <div
                    key={index}
                    className={cn(
                        'flex items-start gap-4',
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                    >
                    {message.role === 'assistant' && (
                        <Avatar className="h-9 w-9 border-2 border-primary">
                        <AvatarFallback>
                            <Sparkles />
                        </AvatarFallback>
                        </Avatar>
                    )}
                    <div
                        className={cn(
                        'max-w-md rounded-2xl p-4',
                        message.role === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary'
                        )}
                    >
                        <p className="text-sm">{message.content}</p>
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
                    <div className="flex items-start gap-4 justify-start">
                        <Avatar className="h-9 w-9 border-2 border-primary">
                        <AvatarFallback>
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
        <div className="border-t bg-background/80 p-4">
          <div className="relative">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask a question..."
              className="h-12 rounded-full pl-4 pr-14"
              disabled={isPending}
            />
            <Button
              type="submit"
              size="icon"
              className="absolute right-2 top-1/2 h-9 w-9 -translate-y-1/2 rounded-full"
              onClick={handleSendMessage}
              disabled={isPending}
            >
              <Sparkles className="h-5 w-5" />
              <span className="sr-only">Send</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
