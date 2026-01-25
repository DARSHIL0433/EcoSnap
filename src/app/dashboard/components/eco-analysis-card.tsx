import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScanProductForEcoAnalysisOutput } from '@/ai/flows/scan-product-for-eco-analysis';
import {
  Package,
  Footprints,
  Recycle,
  ShieldCheck,
  Star,
} from 'lucide-react';

interface EcoAnalysisCardProps {
  analysis: ScanProductForEcoAnalysisOutput;
}

const getEcoScoreColor = (score: number) => {
  if (score > 75) return 'bg-green-400';
  if (score > 50) return 'bg-yellow-400';
  if (score > 25) return 'bg-orange-400';
  return 'bg-red-500';
};

const getEcoScoreTextColor = (score: number) => {
  if (score > 75) return 'text-green-400';
  if (score > 50) return 'text-yellow-400';
  if (score > 25) return 'text-orange-400';
  return 'text-red-500';
};


const InfoItem = ({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) => (
  <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-4">
    <div className="flex items-center gap-3">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <h4 className="font-semibold text-muted-foreground">{label}</h4>
    </div>
    <p className="text-lg font-bold text-foreground">{value}</p>
  </div>
);

export default function EcoAnalysisCard({ analysis }: EcoAnalysisCardProps) {
  const ecoScoreColor = getEcoScoreColor(analysis.ecoScore);
  const ecoScoreTextColor = getEcoScoreTextColor(analysis.ecoScore);

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">{analysis.productName}</CardTitle>
        <p className="text-muted-foreground text-lg">by {analysis.brand}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-baseline justify-between">
            <h3 className="mb-2 font-headline text-lg font-semibold">Eco Score</h3>
            <span
              className={`font-headline text-4xl font-bold ${ecoScoreTextColor}`}
            >
              {analysis.ecoScore}
              <span className="text-xl text-muted-foreground">/100</span>
            </span>
          </div>
          <Progress value={analysis.ecoScore} indicatorClassName={ecoScoreColor} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InfoItem
            icon={Package}
            label="Packaging"
            value={analysis.packagingType}
          />
          <InfoItem
            icon={Footprints}
            label="Carbon Footprint"
            value={analysis.carbonFootprintEstimate}
          />
          <InfoItem
            icon={Recycle}
            label="Recyclability"
            value={analysis.recyclabilityLevel}
          />
          <InfoItem
            icon={ShieldCheck}
            label="Ingredients Safety"
            value={analysis.ingredientsSafety}
          />
          <InfoItem
            icon={Star}
            label="Sustainability Rating"
            value={analysis.sustainabilityRating}
          />
        </div>
      </CardContent>
    </Card>
  );
}
