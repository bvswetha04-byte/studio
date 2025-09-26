'use client';

import * as React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import { caseStudies, rolePlayScenarios } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { analyzeInterventionChoices } from '@/ai/flows/analyze-intervention-choices';
import type { AnalyzeInterventionChoicesOutput } from '@/ai/flows/analyze-intervention-choices';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Lightbulb, MessageSquare } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function CasePage({ params }: { params: { id: string } }) {
  const [selectedIntervention, setSelectedIntervention] = React.useState<
    string | null
  >(null);
  const [analysisResult, setAnalysisResult] =
    React.useState<AnalyzeInterventionChoicesOutput | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const caseStudy = caseStudies.find((cs) => cs.id === params.id);
  const rolePlayScenario = rolePlayScenarios.find(s => s.caseStudyId === params.id);
  const image = PlaceHolderImages.find(
    (img) => img.id === caseStudy?.imageId
  );

  if (!caseStudy) {
    notFound();
  }

  const handleAnalyzeClick = async () => {
    if (!selectedIntervention) {
      setError('Please select an intervention choice first.');
      return;
    }
    
    const choiceText = caseStudy.interventionChoices.find(c => c.id === selectedIntervention)?.text;
    if (!choiceText) {
      setError('Could not find the selected intervention text.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeInterventionChoices({
        caseStudyDescription: `${caseStudy.clientInfo} ${caseStudy.presentingProblem}`,
        studentInterventionChoices: choiceText,
      });
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing the choice. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="overflow-hidden">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                width={1200}
                height={400}
                className="w-full h-64 object-cover"
                data-ai-hint={image.imageHint}
              />
            )}
            <CardHeader>
              <CardTitle className="text-3xl font-headline">
                {caseStudy.title}
              </CardTitle>
              <div className="flex flex-wrap gap-2 pt-2">
                {caseStudy.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Client Information</h3>
                <p className="text-muted-foreground">{caseStudy.clientInfo}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Presenting Problem</h3>
                <p className="text-muted-foreground">
                  {caseStudy.presentingProblem}
                </p>
              </div>
            </CardContent>
          </Card>

          {rolePlayScenario && (
             <Card>
                <CardHeader>
                    <CardTitle>Role-Play Simulation</CardTitle>
                    <CardDescription>Practice your communication skills in a simulated dialogue.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href={`/role-play/${rolePlayScenario.id}`}>
                        <Button>
                            <MessageSquare className="mr-2 h-4 w-4"/>
                            Start Role-Play: {rolePlayScenario.title}
                        </Button>
                    </Link>
                </CardContent>
             </Card>
          )}

        </div>

        <div className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle>Intervention Choice</CardTitle>
              <CardDescription>
                Select the most appropriate primary intervention strategy.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup
                value={selectedIntervention || ''}
                onValueChange={setSelectedIntervention}
              >
                {caseStudy.interventionChoices.map((choice) => (
                  <div
                    key={choice.id}
                    className="flex items-center space-x-2 p-3 rounded-md border has-[:checked]:border-primary"
                  >
                    <RadioGroupItem value={choice.id} id={choice.id} />
                    <Label htmlFor={choice.id} className="flex-1 cursor-pointer">
                      {choice.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
              <Button
                onClick={handleAnalyzeClick}
                disabled={isLoading || !selectedIntervention}
                className="w-full"
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Lightbulb className="mr-2 h-4 w-4" />
                )}
                Analyze Choice
              </Button>
            </CardContent>
          </Card>
          
          {error && <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>}

          {analysisResult && (
            <Alert className="animate-in fade-in-50 slide-in-from-bottom-5">
              <Lightbulb className="h-4 w-4" />
              <AlertTitle>AI-Powered Analysis</AlertTitle>
              <AlertDescription className="space-y-4 mt-2">
                <div>
                  <h4 className="font-semibold">Predicted Client Reaction:</h4>
                  <p>{analysisResult.predictedClientReaction}</p>
                </div>
                <Separator/>
                <div>
                  <h4 className="font-semibold">Rationale:</h4>
                  <p>{analysisResult.rationale}</p>
                </div>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
}
