import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, AlertCircle, GitBranch, Settings, Palette } from "lucide-react";

export default function ProjectSpinUp() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Project Spin-Up Console</h1>
          <p className="text-muted-foreground">
            Configure and provision your project infrastructure
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Provisioning Checklist</CardTitle>
                <CardDescription>
                  Complete these steps to set up your project
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <p className="font-medium">Repository Created</p>
                    <p className="text-sm text-muted-foreground">GitHub repository initialized</p>
                  </div>
                  <Badge variant="success">Complete</Badge>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div className="flex-1">
                    <p className="font-medium">CI/CD Pipeline</p>
                    <p className="text-sm text-muted-foreground">GitHub Actions configured</p>
                  </div>
                  <Badge variant="success">Complete</Badge>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <div className="flex-1">
                    <p className="font-medium">Environment Setup</p>
                    <p className="text-sm text-muted-foreground">Configuring staging and production</p>
                  </div>
                  <Badge variant="warning">In Progress</Badge>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border border-border rounded-lg">
                  <AlertCircle className="h-5 w-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="font-medium">Client Portal</p>
                    <p className="text-sm text-muted-foreground">Branding and customization pending</p>
                  </div>
                  <Badge variant="outline">Pending</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Provision Logs</CardTitle>
                <CardDescription>
                  Real-time provisioning status and logs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-muted p-4 rounded-lg font-mono text-sm space-y-2">
                  <div className="text-green-600">[2024-01-15 10:30:15] Repository created successfully</div>
                  <div className="text-green-600">[2024-01-15 10:30:45] CI/CD pipeline configured</div>
                  <div className="text-yellow-600">[2024-01-15 10:31:00] Setting up staging environment...</div>
                  <div className="text-muted-foreground">[2024-01-15 10:31:15] Waiting for environment provisioning...</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configuration</CardTitle>
                <CardDescription>
                  Project settings and options
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Repository Provider</label>
                  <div className="flex items-center space-x-2">
                    <GitBranch className="h-4 w-4" />
                    <span className="text-sm">GitHub</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Template</label>
                  <div className="text-sm text-muted-foreground">React + TypeScript + Tailwind</div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Environments</label>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 rounded-full bg-green-500"></div>
                      <span className="text-sm">Staging</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                      <span className="text-sm">Production</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Branding Options</CardTitle>
                <CardDescription>
                  Customize client portal appearance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Logo</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <Palette className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Upload logo</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Color Scheme</label>
                  <div className="flex space-x-2">
                    <div className="h-8 w-8 rounded bg-blue-500"></div>
                    <div className="h-8 w-8 rounded bg-green-500"></div>
                    <div className="h-8 w-8 rounded bg-purple-500"></div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full">
                  <Settings className="mr-2 h-4 w-4" />
                  Continue Setup
                </Button>
                <Button variant="outline" className="w-full">
                  Dry Run
                </Button>
                <Button variant="outline" className="w-full">
                  Rollback
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}