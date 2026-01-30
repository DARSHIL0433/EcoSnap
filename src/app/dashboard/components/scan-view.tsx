'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import {
  scanProductForEcoAnalysis,
  ScanProductForEcoAnalysisOutput,
} from '@/ai/flows/scan-product-for-eco-analysis';
import {
  getEcoFriendlyRecommendations,
  GetEcoFriendlyRecommendationsOutput,
} from '@/ai/flows/get-eco-friendly-recommendations';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, Loader2, Camera } from 'lucide-react';
import Image from 'next/image';
import EcoAnalysisCard from './eco-analysis-card';
import RecommendationsCard from './recommendations-card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useFirestore,
  useUser,
  errorEmitter,
  FirestorePermissionError,
} from '@/firebase';
import { doc, increment, updateDoc } from 'firebase/firestore';

const toBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

const SkeletonCard = () => (
  <div>
    <Card className="glass-card h-full">
      <CardContent className="flex h-full flex-col items-center justify-between gap-4 p-4 text-center">
        <Skeleton className="aspect-square w-full rounded-xl" />
        <div className="flex-1 w-full space-y-2">
          <Skeleton className="h-5 w-3/4 mx-auto" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6 mx-auto" />
        </div>
        <Skeleton className="h-10 w-full rounded-lg" />
      </CardContent>
    </Card>
  </div>
);

export default function ScanView() {
  const [isScanning, startScanTransition] = useTransition();
  const [isRecommendationsLoading, setRecommendationsLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [analysis, setAnalysis] =
    useState<ScanProductForEcoAnalysisOutput | null>(null);
  const [recommendations, setRecommendations] =
    useState<GetEcoFriendlyRecommendationsOutput | null>(null);

  const [mode, setMode] = useState<'select' | 'upload' | 'camera'>('select');
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCameraInitializing, setIsCameraInitializing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    const startCamera = async () => {
        if (videoRef.current && !videoRef.current.srcObject) {
            setIsCameraInitializing(true);
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
                setHasCameraPermission(true);
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (error) {
                console.error('Error accessing camera:', error);
                setHasCameraPermission(false);
                toast({
                    variant: 'destructive',
                    title: 'Camera Access Denied',
                    description: 'Please enable camera permissions in your browser settings to use the camera.',
                });
                setMode('select');
            } finally {
                setIsCameraInitializing(false);
            }
        }
    };

    if (mode === 'camera') {
        startCamera();
    } else {
        stopCamera();
    }

    return () => {
        stopCamera();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const performScan = (dataUri: string) => {
    startScanTransition(async () => {
      try {
        const analysisResult = await scanProductForEcoAnalysis({
          photoDataUri: dataUri,
        });
        
        setAnalysis(analysisResult);

        // Only update points if the analysis was successful and we have a user
        if (analysisResult.productName !== 'Analysis Failed' && user && firestore) {
          const pointsEarned = 10 + Math.floor(analysisResult.ecoScore / 10);

          const userRef = doc(firestore, 'users', user.uid);
          const userUpdateData = {
            id: user.uid,
            totalPoints: increment(pointsEarned),
            totalScans: increment(1),
          };
          updateDoc(userRef, userUpdateData).catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
              path: userRef.path,
              operation: 'update',
              requestResourceData: userUpdateData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });

          const leaderboardRef = doc(firestore, 'leaderboard', user.uid);
          const leaderboardUpdateData = {
            userId: user.uid,
            points: increment(pointsEarned),
            totalScans: increment(1),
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
          description:
            'Could not analyze the product image. Please try another one.',
        });
        setPreview(null);
        setAnalysis(null);
      }
    });
  };

  const fetchRecommendations = async (productName: string) => {
    setRecommendationsLoading(true);
    setRecommendations(null);
    try {
      const result = await getEcoFriendlyRecommendations({
        productDescription: productName,
      });
      setRecommendations(result);
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
      toast({
        variant: 'destructive',
        title: 'Could Not Get Alternatives',
        description: 'The recommendation service may be temporarily unavailable.',
      });
      setRecommendations([]); // Set to empty array on failure
    } finally {
      setRecommendationsLoading(false);
    }
  };

  useEffect(() => {
    if (analysis && analysis.productName !== 'Analysis Failed') {
        fetchRecommendations(analysis.productName);
    } else if (analysis) { // This handles the 'Analysis Failed' case
        setRecommendations([]);
    }
    // This effect should only run when the analysis is complete.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [analysis]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setAnalysis(null);
      setRecommendations(null);
      toBase64(file).then(performScan);
    }
  };
  
  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        if (context) {
            context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUri = canvas.toDataURL('image/jpeg');
            stopCamera();
            setPreview(dataUri);
            setAnalysis(null);
            setRecommendations(null);
            performScan(dataUri);
        }
    }
  };

  const handleReset = () => {
    stopCamera();
    setPreview(null);
    setAnalysis(null);
    setRecommendations(null);
    setMode('select');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };
  
  const isPending = isScanning || isRecommendationsLoading;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card className="glass-card flex flex-col">
        <CardContent className="flex flex-1 flex-col items-center justify-center p-6">
          {!preview && mode === 'select' && (
              <div className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-white/5 p-12 text-center">
                <h3 className="font-headline text-xl font-semibold">
                  Scan a Product
                </h3>
                <p className="mb-4 text-muted-foreground">
                  Use your camera or upload an image to scan.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button onClick={() => setMode('upload')} className="button-glow">
                    <UploadCloud className="mr-2"/>
                    Upload Image
                  </Button>
                  <Button onClick={() => setMode('camera')} variant="secondary">
                    <Camera className="mr-2"/>
                    Use Camera
                  </Button>
                </div>
              </div>
          )}

          {!preview && mode === 'upload' && (
            <div className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-white/5 p-12 text-center">
              <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="font-headline text-xl font-semibold">
                Upload Product Image
              </h3>
              <p className="mb-4 text-muted-foreground">
                Drag and drop or click to upload an image to scan.
              </p>
              <div className="flex flex-col items-center gap-2">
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
                      disabled={isScanning}
                    />
                  </label>
                </Button>
                <Button variant="link" onClick={() => setMode('select')}>Back</Button>
              </div>
            </div>
          )}
          
          {!preview && mode === 'camera' && (
            <div className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-white/5 p-4 text-center aspect-video">
                {isCameraInitializing && (
                    <div className="flex flex-col items-center justify-center h-full">
                        <Loader2 className="mb-4 h-12 w-12 animate-spin text-muted-foreground" />
                        <p>Starting camera...</p>
                    </div>
                )}
                {!isCameraInitializing && hasCameraPermission === false && (
                    <div className="flex flex-col items-center justify-center h-full text-destructive">
                        <p>Camera access was denied.</p>
                        <p className="text-sm">Please enable it in your browser settings.</p>
                        <Button variant="secondary" className="mt-4" onClick={() => setMode('select')}>Back</Button>
                    </div>
                )}
                {!isCameraInitializing && hasCameraPermission && (
                    <div className="relative w-full h-full">
                        <video ref={videoRef} className="w-full h-full rounded-md object-cover" autoPlay playsInline muted />
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
                            <Button onClick={handleCapture} size="lg" className="button-glow rounded-full h-16 w-16 p-0">
                                <Camera className="h-8 w-8" />
                            </Button>
                        </div>
                         <div className="absolute top-4 right-4">
                            <Button variant="secondary" onClick={() => setMode('select')}>Cancel</Button>
                        </div>
                    </div>
                )}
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
              {isScanning && (
                <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl">
                  <div className="relative w-full h-full overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary animate-scan-line rounded-full" />
                  </div>
                  <Loader2 className="w-8 h-8 text-primary animate-spin absolute" />
                  <p className="absolute bottom-10 text-lg text-foreground font-medium">
                    Analyzing...
                  </p>
                </div>
              )}
              <div className="absolute bottom-4">
                <Button
                  onClick={handleReset}
                  variant="secondary"
                  disabled={isScanning}
                >
                  Scan Another Product
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="space-y-8">
        {isScanning && !analysis && (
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
          </div>
        )}

        {analysis && (
          <>
            <EcoAnalysisCard analysis={analysis} />
            <div className="mt-8">
              {isRecommendationsLoading ? (
                <Card className="glass-card">
                  <CardHeader>
                    <Skeleton className="h-8 w-1/3" />
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <SkeletonCard key={i} />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                recommendations && (
                  <RecommendationsCard recommendations={recommendations} />
                )
              )}
            </div>
          </>
        )}
        {!isScanning && !analysis && (
          <Card className="glass-card flex h-full items-center justify-center">
            <div className="p-12 text-center text-muted-foreground">
              <p>Your eco-analysis will appear here.</p>
            </div>
          </Card>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
