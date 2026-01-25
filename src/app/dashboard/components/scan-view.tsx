'use client';

import { useState, useTransition, useRef } from 'react';
import {
  scanProductForEcoAnalysis,
  ScanProductForEcoAnalysisOutput,
} from '@/ai/flows/scan-product-for-eco-analysis';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, Loader2 } from 'lucide-react';
import Image from 'next/image';
import EcoAnalysisCard from './eco-analysis-card';
import RecommendationsCard from './recommendations-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useFirestore, useUser, errorEmitter, FirestorePermissionError } from '@/firebase';
import { doc, increment, updateDoc } from 'firebase/firestore';

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export default function ScanView() {
  const [isPending, startTransition] = useTransition();
  const [preview, setPreview] = useState<string | null>(null);
  const [analysis, setAnalysis] =
    useState<ScanProductForEcoAnalysisOutput | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setAnalysis(null);

      startTransition(async () => {
        try {
          const dataUri = await toBase64(file);
          const analysisResult = await scanProductForEcoAnalysis({
            photoDataUri: dataUri,
          });
          setAnalysis(analysisResult);

          if (user && firestore) {
            const pointsEarned = 10 + Math.floor(analysisResult.ecoScore / 10);
            
            const userRef = doc(firestore, 'users', user.uid);
            const userUpdateData = {
              id: user.uid,
              totalPoints: increment(pointsEarned),
              totalScans: increment(1)
            };
            updateDoc(userRef, userUpdateData).catch(
              async (serverError) => {
                const permissionError = new FirestorePermissionError({
                  path: userRef.path,
                  operation: 'update',
                  requestResourceData: userUpdateData,
                });
                errorEmitter.emit('permission-error', permissionError);
              }
            );

            const leaderboardRef = doc(firestore, 'leaderboard', user.uid);
            const leaderboardUpdateData = {
              userId: user.uid,
              points: increment(pointsEarned),
              totalScans: increment(1)
            };
            updateDoc(leaderboardRef, leaderboardUpdateData).catch(
              async (serverError) => {
                const permissionError = new FirestorePermissionError({
                  path: leaderboardRef.path,
                  operation: 'update',
                  requestResourceData: leaderboardUpdateData,
                });
                errorEmitter.emit('permission-error', permissionError);
              }
            );
          }
        } catch (error) {
          console.error('Analysis failed:', error);
          toast({
            variant: 'destructive',
            title: 'Analysis Failed',
            description: 'Could not analyze the product image. Please try another one.',
          });
          setPreview(null);
        }
      });
    }
  };

  const handleReset = () => {
    setPreview(null);
    setAnalysis(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="glass-card flex flex-col">
        <CardContent className="flex flex-1 flex-col items-center justify-center p-6">
          {!preview && (
            <div className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-white/5 p-12 text-center">
              <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="font-headline text-xl font-semibold">
                Upload Product Image
              </h3>
              <p className="mb-4 text-muted-foreground">
                Drag and drop or click to upload an image to scan.
              </p>
              <Button asChild className="button-glow">
                <label htmlFor="file-upload">
                  Browse Files
                  <input
                    id="file-upload"
                    type="file"
                    ref={fileInputRef}
                    className="sr-only"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={isPending}
                  />
                </label>
              </Button>
            </div>
          )}
          {preview && (
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              <Image
                src={preview}
                alt="Product preview"
                width={400}
                height={400}
                className="rounded-xl object-contain"
              />
              {isPending && (
                <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl">
                    <div className="relative w-full h-full overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-primary animate-scan-line rounded-full" />
                    </div>
                    <Loader2 className="w-8 h-8 text-primary animate-spin absolute" />
                    <p className="absolute bottom-10 text-lg text-foreground font-medium">Analyzing...</p>
                </div>
              )}
              <div className="absolute bottom-4">
                <Button onClick={handleReset} variant="secondary" disabled={isPending}>
                  Scan Another Product
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className='space-y-8'>
        {isPending && (
          <div className="space-y-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="mt-2 h-4 w-1/2" />
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                </div>
              </CardContent>
            </Card>
            <Card className="glass-card">
              <CardContent className="p-6">
                 <Skeleton className="h-8 w-1/2" />
                 <div className="mt-4">
                    <Skeleton className="h-72 w-full rounded-xl" />
                 </div>
              </CardContent>
            </Card>
          </div>
        )}

        {analysis && (
            <>
              <EcoAnalysisCard analysis={analysis} />
              {analysis.recommendations && analysis.recommendations.length > 0 && (
                <div className="mt-8">
                  <RecommendationsCard recommendations={analysis.recommendations} />
                </div>
              )}
            </>
        )}
        {!isPending && !analysis && (
            <Card className="glass-card flex h-full items-center justify-center">
                <div className="p-12 text-center text-muted-foreground">
                    <p>Your eco-analysis will appear here.</p>
                </div>
            </Card>
        )}
      </div>
    </div>
  );
}
