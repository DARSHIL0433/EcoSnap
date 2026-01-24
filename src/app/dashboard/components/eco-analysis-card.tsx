import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScanProductForEcoAnalysisOutput } from '@/ai/flows/scan-product-for-eco-analysis';
import {
  Package,
  Footprints,
  Recycle,
  ShieldCheck,
  Star,
  Thermometer,
} from 'lucide-react';

interface EcoAnalysisCardProps {
  analysis: ScanProductForEcoAnalysisOutput;
}

const getEcoScoreColor = (score: number) => {
  if (score > 75) return 'bg-green-500';
  if (score > 50) return 'bg-yellow-500';
  if (score > 25) return 'bg-orange-500';
  return 'bg-red-500';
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
  <div className="flex flex-col gap-2 rounded-lg border bg-secondary/50 p-4">
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <h4 className="font-semibold text-muted-foreground">{label}</h4>
    </div>
    <p className="text-lg font-bold text-foreground">{value}</p>
  </div>
);

export default function EcoAnalysisCard({ analysis }: EcoAnalysisCardProps) {
  const ecoScoreColor = getEcoScoreColor(analysis.ecoScore);

  return (
    <Card className="bg-card/70 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{analysis.productName}</CardTitle>
        <p className="text-muted-foreground">by {analysis.brand}</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-baseline justify-between">
            <h3 className="mb-2 font-headline text-lg font-semibold">Eco Score</h3>
            <span
              className={`font-headline text-3xl font-bold ${ecoScoreColor.replace('bg-', 'text-')}`}
            >
              {analysis.ecoScore}
              <span className="text-xl">/100</span>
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
