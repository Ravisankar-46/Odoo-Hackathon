import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { goals, type ESGGoal } from '@/api/client'

const stateColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  draft: 'secondary',
  in_progress: 'default',
  achieved: 'outline',
  missed: 'destructive',
}

export default function GoalsPage() {
  const [items, setItems] = useState<ESGGoal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    goals.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-muted-foreground">Loading...</p>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">ESG Goals</h1>
          <p className="text-muted-foreground">Track sustainability targets across E, S, and G pillars.</p>
        </div>
        <Button>New Goal</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((goal) => (
          <Card key={goal.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="text-base">{goal.name}</CardTitle>
                <Badge variant="secondary" className="mt-1">{goal.goal_type}</Badge>
              </div>
              <Badge variant={stateColors[goal.state]}>{goal.state.replace('_', ' ')}</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{goal.current_value} / {goal.target_value}{goal.unit ? ` ${goal.unit}` : ''}</span>
                </div>
                <div className="h-2 rounded-full bg-secondary">
                  <div
                    className="h-2 rounded-full bg-primary transition-all"
                    style={{ width: `${Math.min((goal.current_value / goal.target_value) * 100, 100)}%` }}
                  />
                </div>
                {goal.deadline && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Deadline</span>
                    <span>{goal.deadline}</span>
                  </div>
                )}
                {goal.assigned_to && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Assigned to</span>
                    <span>{goal.assigned_to.name}</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && (
          <p className="col-span-full text-center text-muted-foreground py-12">No goals yet. Create your first ESG goal.</p>
        )}
      </div>
    </div>
  )
}
