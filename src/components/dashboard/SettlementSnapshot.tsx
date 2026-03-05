import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

function money(n: number) {
  return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export function SettlementSnapshot() {
  const data = {
    available: 124200,
    pending: 48000,
    reserveHeld: 12000,
    nextPayout: "Tomorrow, 10:00 AM",
    currency: "USD",
  };

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-semibold">Settlement snapshot</CardTitle>
        <Badge variant="secondary">{data.currency}</Badge>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Available balance</div>
            <div className="mt-1 text-xl font-semibold">${money(data.available)}</div>
          </div>

          <div className="rounded-lg border p-3">
            <div className="text-xs text-muted-foreground">Pending settlement</div>
            <div className="mt-1 text-xl font-semibold">${money(data.pending)}</div>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-between text-sm">
          <div className="text-muted-foreground">Next payout</div>
          <div className="font-medium">{data.nextPayout}</div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="text-muted-foreground">Reserve held</div>
          <div className="font-medium">${money(data.reserveHeld)}</div>
        </div>
      </CardContent>
    </Card>
  );
}