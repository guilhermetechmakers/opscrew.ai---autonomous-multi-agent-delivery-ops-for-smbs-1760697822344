import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LaunchConsole() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Launch Console</h1>
          <p className="text-muted-foreground">Run QA/security checklists, orchestrate deploys, and publish release notes</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Launch Management</CardTitle>
            <CardDescription>Coming soon - Launch and deployment tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Launch and deployment features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}