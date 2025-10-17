import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform admin view for org/user management, metrics and audits</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Admin Tools</CardTitle>
            <CardDescription>Coming soon - Admin dashboard and management tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Admin dashboard features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}