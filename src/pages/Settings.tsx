import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Settings() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings & Preferences</h1>
          <p className="text-muted-foreground">Org/account management, connectors, security and notifications</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Settings Management</CardTitle>
            <CardDescription>Coming soon - Settings and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Settings and preferences features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}