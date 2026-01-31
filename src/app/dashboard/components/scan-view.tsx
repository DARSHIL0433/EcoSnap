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
import { Upload, Loader2, Camera } from 'lucide-react';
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
import { RecentScansList } from './recent-scans-list';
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

  const [mode, setMode] = useState<'idle' | 'camera'>('idle');
  const [scanType, setScanType] = useState<'live' | 'upload'>('live');

  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(
    null
  );
  const [isCameraInitializing, setIsCameraInitializing] = useState(false);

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

  useEffect(() => {
    const startCamera = async () => {
      if (videoRef.current && !videoRef.current.srcObject) {
        setIsCameraInitializing(true);
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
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
          setMode('idle');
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
  }, [mode, stopCamera, toast]);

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

          // Create Scan History Entry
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

          // Update User totals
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

          // Update Leaderboard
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
        setMode('idle');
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

  const handleScanTrigger = () => {
    if (scanType === 'live') {
      if (navigator.mediaDevices && 'getUserMedia' in navigator.mediaDevices) {
        setMode('camera');
      } else {
        toast({
          variant: 'destructive',
          title: 'Camera not supported',
          description: 'Please try uploading an image instead.',
        });
        setScanType('upload');
      }
    } else {
      fileInputRef.current?.click();
    }
  };

  const handleReset = () => {
    stopCamera();
    setPreview(null);
    setAnalysis(null);
    setRecommendations(null);
    setMode('idle');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadClick = () => {
    setScanType('upload');
    fileInputRef.current?.click();
  };

  const isPending = isScanning || isRecommendationsLoading;
  const showInitialView = mode === 'idle' && !preview && !analysis;
  const showCameraView = mode === 'camera' && !preview;
  const showResultsView = !!(preview || analysis);
  const scanButtonText = scanType === 'live' ? 'Tap to Scan' : 'Tap to Upload';

  return (
    <div className="w-full">
      {showInitialView && (
        <div className="flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-28">
            <div className="flex items-center gap-2 rounded-full bg-secondary p-1">
              <Button
                variant={scanType === 'live' ? 'default' : 'ghost'}
                onClick={() => setScanType('live')}
                className="rounded-full px-6"
              >
                <Camera className="mr-2 h-4 w-4" />
                Scan Live
              </Button>
              <Button
                variant={scanType === 'upload' ? 'default' : 'ghost'}
                onClick={handleUploadClick}
                className="rounded-full px-6"
              >
                <Upload className="mr-2 h-4 w-4" />
                Upload Image
              </Button>
              <input
                id="file-upload"
                type="file"
                ref={fileInputRef}
                className="sr-only"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isScanning}
              />
            </div>

            <div className="relative w-full flex flex-col items-center justify-center gap-4 overflow-x-hidden">
              <div className="absolute w-[350px] h-[350px] rounded-full border border-border animate-ripple" />
              <div className="absolute w-[450px] h-[450px] rounded-full border border-border animate-ripple" style={{ animationDelay: '1.25s' }} />
              <button
                onClick={handleScanTrigger}
                className="group relative z-10 flex h-48 w-48 flex-col items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-2xl shadow-primary/30 transition-transform hover:scale-105 border-8 border-white"
              >
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white"
                >
                  <path
                    d="M3 7V4C3 3.44772 3.44772 3 4 3H7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 3H20C20.5523 3 21 3.44772 21 4V7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M21 17V20C21 20.5523 20.5523 21 20 21H17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 21H4C3.44772 21 3 20.5523 3 20V17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <p className="font-semibold uppercase tracking-widest text-muted-foreground z-10">
                {scanButtonText}
              </p>
            </div>
          </div>
          <RecentScansList />
        </div>
      )}

      {showCameraView && (
        <div className="w-full max-w-2xl mx-auto">
          <div className="relative flex w-full flex-col items-center justify-center rounded-2xl border bg-black text-center aspect-video overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />

            {isCameraInitializing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90">
                <Loader2 className="mb-4 h-12 w-12 animate-spin text-muted-foreground" />
                <p>Starting camera...</p>
              </div>
            )}

            {hasCameraPermission && !isCameraInitializing && (
              <>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <Button
                    onClick={handleCapture}
                    size="lg"
                    className="button-glow h-16 w-16 rounded-full p-0"
                  >
                    <Camera className="h-8 w-8" />
                  </Button>
                </div>
                <div className="absolute top-4 right-4">
                  <Button variant="secondary" onClick={handleReset}>
                    Cancel
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showResultsView && (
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
                    {/* Corner brackets */}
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
            <Button
              onClick={handleReset}
              variant="outline"
              disabled={isScanning}
            >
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
      )}

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
