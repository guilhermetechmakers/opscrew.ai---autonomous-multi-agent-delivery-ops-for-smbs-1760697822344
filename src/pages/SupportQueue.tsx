import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SupportQueue() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Support & SLA Queue</h1>
          <p className="text-muted-foreground">Lightweight ticket triage with AI assistance and SLA enforcement</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Support Management</CardTitle>
            <CardDescription>Coming soon - Support and SLA management tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Support and SLA management features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}