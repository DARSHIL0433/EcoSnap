'use client';

import { useState, useTransition, useRef, useEffect, useCallback } from 'react';
import {
  scanProductForEcoAnalysis,
  ScanProductForEcoAnalysisOutput,
} from '@/ai/flows/scan-product-for-eco-analysis';
import {
  getEcoFriendlyRecommendations,
  GetEcoFriendlyRecommendationsOutput,
} from '@/ai/flows/get-eco-friendly-recommendations';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  Upload,
  Loader2,
  Camera,
  ScanLine as ScanLineIcon,
  Zap,
  CameraReverse,
  X,
} from 'lucide-react';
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
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  increment,
  updateDoc,
} from 'firebase/firestore';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardContent } from '@/components/ui/card';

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

  const [facingMode, setFacingMode] = useState<'environment' | 'user'>(
    'environment'
  );
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(
    null
  );
  const [isCameraInitializing, setIsCameraInitializing] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    if (navigator.mediaDevices && 'getUserMedia' in navigator.mediaDevices) {
      stopCamera();
      setIsCameraInitializing(true);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
        });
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
          description:
            'Please enable camera permissions in your browser settings to use the camera.',
        });
      } finally {
        setIsCameraInitializing(false);
      }
    } else {
      setHasCameraPermission(false);
      toast({
        variant: 'destructive',
        title: 'Camera Not Supported',
        description: 'Your browser does not support camera access.',
      });
      setIsCameraInitializing(false);
    }
  }, [facingMode, stopCamera, toast]);

  useEffect(() => {
    // Automatically start the camera when the component mounts and there's no result
    if (!analysis && !preview) {
      startCamera();
    }

    return () => {
      stopCamera();
    };
    // The dependencies are carefully chosen to re-trigger only when needed.
  }, [startCamera, analysis, preview, stopCamera]);

  const performScan = (dataUri: string) => {
    startScanTransition(async () => {
      try {
        const analysisResult = await scanProductForEcoAnalysis({
          photoDataUri: dataUri,
        });
        setAnalysis(analysisResult);

        if (
          analysisResult.productName !== 'Analysis Failed' &&
          user &&
          firestore
        ) {
          const pointsEarned = 10 + Math.floor(analysisResult.ecoScore / 10);
          const scanHistoryRef = collection(
            firestore,
            `users/${user.uid}/scanHistory`
          );
          const newScanData = {
            userId: user.uid,
            productName: analysisResult.productName,
            ecoScore: analysisResult.ecoScore,
            scannedAt: serverTimestamp(),
            pointsEarned: pointsEarned,
            packagingType: analysisResult.packagingType,
          };
          addDoc(scanHistoryRef, newScanData).catch(async (serverError) => {
            const permissionError = new FirestorePermissionError({
              path: scanHistoryRef.path,
              operation: 'create',
              requestResourceData: newScanData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });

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
        handleReset();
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
        description:
          'The recommendation service may be temporarily unavailable.',
      });
      setRecommendations([]);
    } finally {
      setRecommendationsLoading(false);
    }
  };

  useEffect(() => {
    if (analysis && analysis.productName !== 'Analysis Failed') {
      fetchRecommendations(analysis.productName);
    } else if (analysis) {
      setRecommendations([]);
    }
  }, [analysis]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      stopCamera();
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
    setPreview(null);
    setAnalysis(null);
    setRecommendations(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    // The useEffect will handle restarting the camera.
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const toggleFacingMode = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  const showResultsView = !!(preview || analysis);
  const isPending = isScanning || isRecommendationsLoading;

  if (showResultsView) {
    return (
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col items-center gap-6">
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
                <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex flex-col items-center justify-center rounded-xl overflow-hidden">
                  <div className="animate-scanner-corner-pulse absolute top-4 left-4 h-8 w-8 rounded-tl-lg border-t-2 border-l-2 border-primary" />
                  <div className="animate-scanner-corner-pulse absolute top-4 right-4 h-8 w-8 rounded-tr-lg border-t-2 border-r-2 border-primary" />
                  <div className="animate-scanner-corner-pulse absolute bottom-4 left-4 h-8 w-8 rounded-bl-lg border-b-2 border-l-2 border-primary" />
                  <div className="animate-scanner-corner-pulse absolute bottom-4 right-4 h-8 w-8 rounded-br-lg border-b-2 border-r-2 border-primary" />
                  <div className="relative w-full h-full">
                    <div className="absolute left-0 w-full h-1 bg-primary animate-scan-line rounded-full" />
                  </div>
                  <Loader2 className="w-8 h-8 text-primary animate-spin absolute" />
                  <p className="absolute bottom-10 text-lg text-foreground font-medium">
                    Analyzing...
                  </p>
                </div>
              )}
            </div>
          )}
          <Button onClick={handleReset} variant="outline" disabled={isScanning}>
            Scan Another Product
          </Button>
        </div>
        <div className="space-y-8">
          {isScanning && !analysis && (
            <Card className="glass-card">
              <CardHeader>
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="mt-2 h-4 w-1/2" />
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                  <Skeleton className="h-16 w-full rounded-xl" />
                </div>
              </CardContent>
            </Card>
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
        </div>
      </div>
    );
  }

  // Initial Scanner View
  return (
    <div
      className={cn(
        'relative mx-auto w-full max-w-3xl aspect-[4/3] overflow-hidden rounded-2xl bg-secondary/50',
        'flex flex-col items-center justify-center text-center'
      )}
    >
      <video
        ref={videoRef}
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-opacity',
          isCameraInitializing ? 'opacity-0' : 'opacity-100'
        )}
        autoPlay
        playsInline
        muted
      />
      <canvas ref={canvasRef} className="hidden" />
      <input
        id="file-upload"
        type="file"
        ref={fileInputRef}
        className="sr-only"
        accept="image/*"
        onChange={handleFileChange}
        disabled={isScanning}
      />

      {(isCameraInitializing || !hasCameraPermission) && (
        <div className="z-10 flex flex-col items-center text-foreground">
          {isCameraInitializing ? (
            <Loader2 className="mb-4 h-12 w-12 animate-spin" />
          ) : (
            <Camera className="mb-4 h-12 w-12" />
          )}
          <p>
            {isCameraInitializing
              ? 'Starting camera...'
              : 'Camera access required'}
          </p>
        </div>
      )}

      {/* --- Overlay --- */}
      <div
        className={cn(
          'absolute inset-0 flex flex-col items-center justify-between p-4 sm:p-6 transition-opacity',
          isCameraInitializing || !hasCameraPermission
            ? 'opacity-0'
            : 'opacity-100'
        )}
      >
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">
            <div className="h-2 w-2 rounded-full bg-primary" />
            POSITION BARCODE WITHIN FRAME
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="icon">
              <Zap />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={handleUploadClick}
            >
              <Upload />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={toggleFacingMode}
            >
              <CameraReverse />
            </Button>
          </div>
        </div>

        <div className="scanner-reticle relative h-48 w-full max-w-sm">
          <div className="absolute top-0 left-0 h-8 w-8 rounded-tl-lg border-t-4 border-l-4 border-primary" />
          <div className="absolute top-0 right-0 h-8 w-8 rounded-tr-lg border-t-4 border-r-4 border-primary" />
          <div className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-lg border-b-4 border-l-4 border-primary" />
          <div className="absolute bottom-0 right-0 h-8 w-8 rounded-br-lg border-b-4 border-r-4 border-primary" />
          <div className="absolute inset-x-0 top-1/2 h-[2px] w-full scanner-line" />
        </div>

        <Button
          size="lg"
          className="h-16 w-48 rounded-full bg-primary text-xl font-bold scanner-glow"
          onClick={handleCapture}
          disabled={isScanning || isCameraInitializing || !hasCameraPermission}
        >
          <ScanLineIcon className="mr-3" />
          SCAN NOW
        </Button>
      </div>
    </div>
  );
}
