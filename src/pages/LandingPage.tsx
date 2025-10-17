import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Rocket, 
  Users, 
  MessageSquare, 
  Search, 
  FileText, 
  HeadphonesIcon,
  ArrowRight,
  CheckCircle,
  Star,
  Play,
  BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Bot,
    title: "AI Intake Agent",
    description: "Conversational lead qualification and proposal generation with e-sign integration.",
    color: "text-blue-500"
  },
  {
    icon: Rocket,
    title: "Project Spin-Up Agent",
    description: "Automated repo creation, CI/CD setup, environment provisioning, and client portal branding.",
    color: "text-purple-500"
  },
  {
    icon: Users,
    title: "PM Agent",
    description: "Sprint planning, task management, capacity planning, and blocker detection with AI assistance.",
    color: "text-green-500"
  },
  {
    icon: MessageSquare,
    title: "Comms Agent",
    description: "Meeting ingestion, AI summarization, action item extraction, and stakeholder notifications.",
    color: "text-orange-500"
  },
  {
    icon: Search,
    title: "Research Agent",
    description: "Spec drafting, user story generation, acceptance criteria, and test plan creation.",
    color: "text-cyan-500"
  },
  {
    icon: FileText,
    title: "Handover Agent",
    description: "Document assembly, knowledge base management, and renewal workflow automation.",
    color: "text-pink-500"
  },
  {
    icon: HeadphonesIcon,
    title: "Support Agent",
    description: "AI-powered ticket triage, SLA management, and escalation with KB integration.",
    color: "text-red-500"
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description: "Real-time project metrics, agent performance, and business intelligence dashboards.",
    color: "text-indigo-500"
  }
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$99",
    period: "/month",
    description: "Perfect for small teams getting started",
    features: [
      "Up to 3 projects",
      "2 AI agents",
      "Basic integrations",
      "Email support",
      "Standard SLA"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "$299",
    period: "/month",
    description: "Ideal for growing service businesses",
    features: [
      "Up to 10 projects",
      "All AI agents",
      "Advanced integrations",
      "Priority support",
      "Custom SLA",
      "Team collaboration"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with complex needs",
    features: [
      "Unlimited projects",
      "All AI agents",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantees",
      "On-premise options"
    ],
    popular: false
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechFlow Solutions",
    content: "OpsCrew.ai transformed our delivery process. We're completing projects 40% faster with higher client satisfaction.",
    avatar: "/avatars/sarah.jpg",
    rating: 5
  },
  {
    name: "Mike Chen",
    role: "CTO, Digital Innovations",
    content: "The AI agents handle routine tasks so our team can focus on high-value work. Game changer for our business.",
    avatar: "/avatars/mike.jpg",
    rating: 5
  },
  {
    name: "Emily Rodriguez",
    role: "Project Manager, CloudFirst",
    content: "The automated project spin-up and handover processes save us hours every week. Highly recommended!",
    avatar: "/avatars/emily.jpg",
    rating: 5
  }
];

export default function LandingPage() {

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">OpsCrew.ai</span>
            </div>
            <div className="flex items-center space-x-4">
              <Link to="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
              🚀 Now in Public Beta
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Autonomous Multi-Agent
              <span className="block text-primary">Delivery Operations</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground max-w-3xl mx-auto">
              Automate intake, proposal generation, project spin-up, delivery orchestration, 
              launch, handover, and support for SMB technical service businesses with AI agents.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link to="/intake">
                <Button size="lg" className="btn-primary">
                  Start Free Intake
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Powered by AI Agents
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Each agent specializes in a specific aspect of project delivery
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="card-hover">
                <CardHeader>
                  <div className={cn("mb-4 h-12 w-12 rounded-lg bg-muted flex items-center justify-center", feature.color)}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              From lead to handover in 5 simple steps
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
            {[
              { step: "1", title: "AI Intake", description: "Qualify leads and generate proposals" },
              { step: "2", title: "Project Spin-Up", description: "Automated repo and environment setup" },
              { step: "3", title: "Delivery", description: "AI-assisted project management" },
              { step: "4", title: "Launch", description: "Automated deployment and release" },
              { step: "5", title: "Handover", description: "Knowledge transfer and support" }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Choose the plan that fits your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card key={plan.name} className={cn(
                "relative",
                plan.popular && "ring-2 ring-primary"
              )}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-success mr-3 flex-shrink-0" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6" variant={plan.popular ? "default" : "outline"}>
                    {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Leading Companies
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              See what our customers are saying
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="card-hover">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.content}"</p>
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center mr-3">
                      <span className="text-sm font-medium">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Transform Your Delivery Process?
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Join hundreds of companies already using OpsCrew.ai to deliver projects faster and more efficiently.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link to="/intake">
              <Button size="lg" variant="secondary" className="btn-primary">
                Start Free Intake
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="lg" variant="outline" className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Sign Up for Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                  <Bot className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold text-foreground">OpsCrew.ai</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Autonomous multi-agent delivery operations for SMB technical service businesses.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">Integrations</a></li>
                <li><a href="#" className="hover:text-foreground">API</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground">Status</a></li>
                <li><a href="#" className="hover:text-foreground">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground text-center">
              © 2024 OpsCrew.ai. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}