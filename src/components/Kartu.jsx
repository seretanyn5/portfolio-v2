import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Kartu({ judul, children, className }) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">{judul}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
