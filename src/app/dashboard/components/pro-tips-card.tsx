import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb, Smartphone, Box } from 'lucide-react';

const ProTip = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className="flex items-start gap-4">
    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
      {icon}
    </div>
    <div>
      <h4 className="font-semibold text-foreground">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

export function ProTipsCard() {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Pro Tips
      </h3>
      <Card className="bg-secondary/50 p-4">
        <CardContent className="space-y-6 p-2">
          <ProTip
            icon={<Lightbulb className="h-5 w-5 text-primary" />}
            title="Optimize Lighting"
            description="Ensure the barcode is well-lit. Avoid shadows and heavy reflections for instant detection."
          />
          <ProTip
            icon={<Smartphone className="h-5 w-5 text-primary" />}
            title="Hold Steady"
            description="Keep your device parallel to the barcode and about 6 inches away for the sharpest focus."
          />
          <ProTip
            icon={<Box className="h-5 w-5 text-primary" />}
            title="Flatten Packaging"
            description="If the label is wrinkled or on a curved surface, try to flatten it to help the camera read clearly."
          />
        </CardContent>
      </Card>
    </div>
  );
}
