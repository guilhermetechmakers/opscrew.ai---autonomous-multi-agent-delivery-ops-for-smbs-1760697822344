import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ResearchWorkspace() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Research & Copilot Workspace</h1>
          <p className="text-muted-foreground">Draft specs, user stories, acceptance criteria and test plans</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Research Tools</CardTitle>
            <CardDescription>Coming soon - Research and documentation tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Research and copilot features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}