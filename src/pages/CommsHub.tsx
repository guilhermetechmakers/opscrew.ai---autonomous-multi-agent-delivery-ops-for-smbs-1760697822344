import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CommsHub() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Meetings & Comms Hub</h1>
          <p className="text-muted-foreground">Manage meeting ingestion, summaries and follow-up tickets</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Communication Management</CardTitle>
            <CardDescription>Coming soon - Meeting and communication tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Meeting ingestion and communication features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}