import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Plus, 
  ArrowUpRight, 
  Users, 
  FolderOpen, 
  MessageSquare, 
  AlertTriangle,
  TrendingUp,
  Clock,
  Bot,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data
const stats = [
  {
    title: "Active Projects",
    value: "12",
    change: "+2 this week",
    trend: "up",
    icon: FolderOpen,
    color: "text-blue-500"
  },
  {
    title: "Open Leads",
    value: "8",
    change: "+3 today",
    trend: "up",
    icon: Users,
    color: "text-green-500"
  },
  {
    title: "SLA Breaches",
    value: "2",
    change: "-1 from yesterday",
    trend: "down",
    icon: AlertTriangle,
    color: "text-red-500"
  },
  {
    title: "Agent Activity",
    value: "94%",
    change: "+5% this week",
    trend: "up",
    icon: Activity,
    color: "text-purple-500"
  }
];

const recentProjects = [
  {
    id: "1",
    name: "E-commerce Platform Redesign",
    client: "TechCorp Inc.",
    status: "active",
    progress: 75,
    dueDate: "2024-02-15",
    agent: "PM Agent"
  },
  {
    id: "2",
    name: "Mobile App Development",
    client: "StartupXYZ",
    status: "active",
    progress: 45,
    dueDate: "2024-03-01",
    agent: "Research Agent"
  },
  {
    id: "3",
    name: "API Integration Project",
    client: "Enterprise Solutions",
    status: "completed",
    progress: 100,
    dueDate: "2024-01-30",
    agent: "Launch Agent"
  }
];

const recentActivity = [
  {
    id: "1",
    type: "task_completed",
    description: "PM Agent completed task 'User Authentication Setup'",
    project: "E-commerce Platform Redesign",
    timestamp: "2 minutes ago",
    agent: "PM Agent"
  },
  {
    id: "2",
    type: "deployment",
    description: "Launch Agent deployed staging environment for Mobile App",
    project: "Mobile App Development",
    timestamp: "15 minutes ago",
    agent: "Launch Agent"
  },
  {
    id: "3",
    type: "meeting_processed",
    description: "Comms Agent processed meeting and extracted 3 action items",
    project: "API Integration Project",
    timestamp: "1 hour ago",
    agent: "Comms Agent"
  },
  {
    id: "4",
    type: "proposal_generated",
    description: "Intake Agent generated proposal for new lead",
    project: "New Lead - Cloud Migration",
    timestamp: "2 hours ago",
    agent: "Intake Agent"
  }
];

const quickActions = [
  {
    title: "Start New Project",
    description: "Create a new project and assign agents",
    icon: Plus,
    href: "/project/new",
    color: "bg-blue-500"
  },
  {
    title: "Review Leads",
    description: "Check and qualify new leads",
    icon: Users,
    href: "/leads",
    color: "bg-green-500"
  },
  {
    title: "Agent Status",
    description: "Monitor agent performance and health",
    icon: Bot,
    href: "/agents",
    color: "bg-purple-500"
  },
  {
    title: "Schedule Meeting",
    description: "Set up client or team meetings",
    icon: MessageSquare,
    href: "/meetings",
    color: "bg-orange-500"
  }
];

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with your projects.
            </p>
          </div>
          <Button className="btn-primary">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title} className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={cn("h-4 w-4", stat.color)} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className={cn(
                  "text-xs text-muted-foreground flex items-center",
                  stat.trend === "up" ? "text-green-600" : "text-red-600"
                )}>
                  <TrendingUp className={cn(
                    "mr-1 h-3 w-3",
                    stat.trend === "down" && "rotate-180"
                  )} />
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Recent Projects */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Projects</CardTitle>
                    <CardDescription>
                      Your active and recently completed projects
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-foreground">{project.name}</h3>
                        <Badge variant={project.status === "completed" ? "success" : "default"}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{project.client}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span className="flex items-center">
                          <Bot className="mr-1 h-3 w-3" />
                          {project.agent}
                        </span>
                        <span className="flex items-center">
                          <Clock className="mr-1 h-3 w-3" />
                          Due {new Date(project.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground mb-1">
                        {project.progress}%
                      </div>
                      <Progress value={project.progress} className="w-20" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>
                  Common tasks and shortcuts
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action) => (
                  <Button
                    key={action.title}
                    variant="outline"
                    className="w-full justify-start h-auto p-4"
                  >
                    <div className={cn("mr-3 h-8 w-8 rounded-lg flex items-center justify-center", action.color)}>
                      <action.icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-foreground">{action.title}</div>
                      <div className="text-xs text-muted-foreground">{action.description}</div>
                    </div>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>
                  Latest updates from your AI agents
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                View All
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground">{activity.description}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {activity.agent}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{activity.project}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}