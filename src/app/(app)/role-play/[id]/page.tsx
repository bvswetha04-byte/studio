'use client';

import * as React from 'react';
import { notFound, useRouter } from 'next/navigation';

import { rolePlayScenarios, caseStudies } from '@/lib/data';
import type { DialogueTurn } from '@/lib/types';
import { provideDynamicFeedback } from '@/ai/flows/provide-dynamic-feedback';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { BrainCircuit, Loader2, Sparkles, User } from 'lucide-react';

type Message = {
  id: number;
  speaker: 'client' | 'therapist' | 'feedback';
  text: string;
};

export default function RolePlayPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const scenario = rolePlayScenarios.find((s) => s.id === params.id);
  
  if (!scenario) {
    notFound();
  }

  const caseStudy = caseStudies.find(cs => cs.id === scenario.caseStudyId);
  const [turnIndex, setTurnIndex] = React.useState(0);
  const [conversation, setConversation] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const [showOptions, setShowOptions] = React.useState(true);

  React.useEffect(() => {
    if (scenario) {
      const firstTurn = scenario.dialogue[0];
      if(firstTurn.speaker === 'client') {
          setConversation([{ id: 0, speaker: 'client', text: firstTurn.text }]);
      }
    }
  }, [scenario]);

  const handleResponseSelection = async (responseText: string) => {
    setShowOptions(false);
    setIsLoading(true);

    const currentTurn = scenario.dialogue[turnIndex];
    const newConversation: Message[] = [
      ...conversation,
      { id: conversation.length, speaker: 'therapist', text: responseText },
    ];
    setConversation(newConversation);

    const previousDialogue = newConversation
      .map(m => `${m.speaker}: ${m.text}`)
      .join('\n');

    try {
      const feedbackResult = await provideDynamicFeedback({
        scenario: `${caseStudy?.title}: ${caseStudy?.description}`,
        studentResponse: responseText,
        previousDialogue,
      });

      const feedbackMessage: Message = {
        id: newConversation.length,
        speaker: 'feedback',
        text: feedbackResult.feedback,
      };
      
      const nextTurnIndex = turnIndex + 1;

      if (nextTurnIndex < scenario.dialogue.length) {
         const nextClientTurn = scenario.dialogue[nextTurnIndex];
         if(nextClientTurn.speaker === 'client'){
            const nextClientMessage: Message = {
                id: newConversation.length + 1,
                speaker: 'client',
                text: nextClientTurn.text,
            };
            setConversation([...newConversation, feedbackMessage, nextClientMessage]);
            setTurnIndex(nextTurnIndex);
            setShowOptions(true);
         }
      } else {
        // End of scenario
         setConversation([...newConversation, feedbackMessage, {
            id: newConversation.length + 2,
            speaker: 'feedback',
            text: 'End of simulation. You have completed this role-play scenario.',
         }]);
      }

    } catch (error) {
      console.error('Failed to get feedback:', error);
      const errorMessage: Message = {
        id: newConversation.length,
        speaker: 'feedback',
        text: 'Sorry, an error occurred while generating feedback. Please try again.',
      };
      setConversation([...newConversation, errorMessage]);
      setShowOptions(true);
    } finally {
      setIsLoading(false);
    }
  };

  const currentTurn = scenario.dialogue[turnIndex] as Extract<DialogueTurn, {speaker: 'client'}>;

  return (
    <div className="flex h-[calc(100vh-theme(space.16)-2*theme(space.6))] flex-col">
       <div className="mb-4">
            <h1 className="text-3xl font-bold font-headline">{scenario.title}</h1>
            <p className="text-muted-foreground">{scenario.description}</p>
        </div>
      <Card className="flex-1 flex flex-col">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {conversation.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.speaker === 'therapist' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.speaker !== 'therapist' && (
                  <Avatar className="w-8 h-8 border">
                    <AvatarFallback className={msg.speaker === 'feedback' ? 'bg-accent text-accent-foreground' : 'bg-primary/20'}>
                      {msg.speaker === 'client' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <BrainCircuit className="w-4 h-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-[75%] rounded-lg p-3 text-sm ${
                    msg.speaker === 'therapist'
                      ? 'bg-primary text-primary-foreground'
                      : msg.speaker === 'feedback' ? 'bg-accent/50 border' : 'bg-muted'
                  }`}
                >
                  {msg.speaker === 'feedback' && <p className='font-bold flex items-center gap-2 mb-2'><Sparkles className='w-4 h-4 text-amber-500'/>AI Feedback</p>}
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                 {msg.speaker === 'therapist' && (
                  <Avatar className="w-8 h-8 border">
                    <AvatarFallback className="bg-secondary">
                        <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
             {isLoading && (
                <div className="flex items-start gap-3 justify-start">
                  <Avatar className="w-8 h-8 border">
                    <AvatarFallback><Loader2 className="w-4 h-4 animate-spin"/></AvatarFallback>
                  </Avatar>
                   <div className="max-w-[75%] rounded-lg p-3 text-sm bg-muted">
                    <p className="italic">Thinking...</p>
                   </div>
                </div>
            )}
          </div>
        </ScrollArea>
        {showOptions && turnIndex < scenario.dialogue.length && (
            <CardFooter className="p-4 border-t">
            <div className="w-full space-y-2">
                <p className="text-sm font-medium text-center text-muted-foreground mb-2">Choose your response:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {currentTurn.responseOptions.map((opt) => (
                    <Button
                    key={opt.id}
                    variant="outline"
                    className="h-auto text-wrap"
                    onClick={() => handleResponseSelection(opt.text)}
                    disabled={isLoading}
                    >
                    {opt.text}
                    </Button>
                ))}
                </div>
            </div>
            </CardFooter>
        )}
        {!showOptions && turnIndex >= scenario.dialogue.length - 1 && (
            <CardFooter className="p-4 border-t justify-center">
                 <Button onClick={() => router.push('/')}>Finish & Return to Dashboard</Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
