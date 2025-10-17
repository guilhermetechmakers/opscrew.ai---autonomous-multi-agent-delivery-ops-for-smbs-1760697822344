import { MainLayout } from "@/components/layout/MainLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Billing() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Billing & Checkout</h1>
          <p className="text-muted-foreground">Subscription & usage billing, payment methods and upgrade flows</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Billing Management</CardTitle>
            <CardDescription>Coming soon - Billing and payment tools</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Billing and payment features are under development.</p>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}