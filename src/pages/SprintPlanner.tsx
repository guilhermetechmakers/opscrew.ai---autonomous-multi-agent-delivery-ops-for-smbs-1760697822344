import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SprintPlanner() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Sprint & Task Planner</h1>
          <p className="text-muted-foreground">Manage sprints and tasks with PM Agent assistance</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Sprint Management</CardTitle>
            <CardDescription>Coming soon - Sprint planning interface</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Sprint and task management features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}