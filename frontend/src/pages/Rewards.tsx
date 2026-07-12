import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { rewards, type Reward } from '@/api/client'
import { Gift } from 'lucide-react'

export default function RewardsPage() {
  const [items, setItems] = useState<Reward[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    rewards.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Rewards</h1>
        <p className="text-muted-foreground">Redeem your ESG points for rewards.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.filter(r => r.active).map((r) => (
          <Card key={r.id} className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-2">
                <Gift className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-base">{r.name}</CardTitle>
              <CardDescription>{r.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-2xl font-bold text-primary">{r.points_required}</div>
                <div className="text-xs text-muted-foreground">points required</div>
                <Badge variant="secondary">{r.reward_type.replace('_', ' ')}</Badge>
                {r.stock_qty >= 0 && (
                  <p className="text-xs text-muted-foreground">{r.stock_qty} remaining</p>
                )}
                <Button size="sm" className="w-full">Redeem</Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {items.filter(r => r.active).length === 0 && !loading && (
          <p className="col-span-full text-center text-muted-foreground py-12">No rewards available yet.</p>
        )}
      </div>
    </div>
  )
}
