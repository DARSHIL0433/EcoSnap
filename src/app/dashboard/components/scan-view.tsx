'use client';

import { useState, useTransition } from 'react';
import {
  getEcoFriendlyRecommendations,
  GetEcoFriendlyRecommendationsOutput,
} from '@/ai/flows/get-eco-friendly-recommendations';
import {
  scanProductForEcoAnalysis,
  ScanProductForEcoAnalysisOutput,
} from '@/ai/flows/scan-product-for-eco-analysis';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud } from 'lucide-react';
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
  const [recommendations, setRecommendations] =
    useState<GetEcoFriendlyRecommendationsOutput | null>(null);

  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setAnalysis(null);
      setRecommendations(null);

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


          if (analysisResult.productName) {
            const recommendationsResult = await getEcoFriendlyRecommendations({
              productDescription: `${analysisResult.productName} by ${analysisResult.brand}`,
            });
            setRecommendations(recommendationsResult);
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
    setRecommendations(null);
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="flex flex-col">
        <CardContent className="flex flex-1 flex-col items-center justify-center p-6">
          {!preview && (
            <div className="flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-card p-12 text-center">
              <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 font-headline text-xl font-semibold">
                Upload Product Image
              </h3>
              <p className="mb-4 text-muted-foreground">
                Drag and drop or click to upload an image to scan.
              </p>
              <Button asChild>
                <label htmlFor="file-upload">
                  Browse Files
                  <input
                    id="file-upload"
                    type="file"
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
            <div className="relative w-full max-w-md">
              <Image
                src={preview}
                alt="Product preview"
                width={400}
                height={400}
                className="aspect-square w-full rounded-lg object-contain"
              />
              <div className="mt-4 flex justify-center">
                <Button onClick={handleReset} variant="outline" disabled={isPending}>
                  Scan Another Product
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div>
        {isPending && (
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="mt-2 h-4 w-1/2" />
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                 <Skeleton className="h-8 w-1/2" />
                 <div className="mt-4 flex gap-4">
                    <Skeleton className="h-48 w-48 rounded-lg" />
                    <Skeleton className="h-48 w-48 rounded-lg" />
                    <Skeleton className="h-48 w-48 rounded-lg" />
                 </div>
              </CardContent>
            </Card>
          </div>
        )}

        {analysis && <EcoAnalysisCard analysis={analysis} />}
        {recommendations && (
          <div className="mt-8">
            <RecommendationsCard recommendations={recommendations} />
          </div>
        )}
        {!isPending && !analysis && (
            <Card className="flex h-full items-center justify-center bg-card/50">
                <div className="p-12 text-center text-muted-foreground">
                    <p>Your eco-analysis will appear here.</p>
                </div>
            </Card>
        )}
      </div>
    </div>
  );
}
