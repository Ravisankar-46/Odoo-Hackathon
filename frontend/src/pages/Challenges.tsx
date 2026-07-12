import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { challenges, type ESGChallenge } from '@/api/client'

const stateColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  draft: 'secondary',
  active: 'default',
  completed: 'outline',
}

export default function ChallengesPage() {
  const [items, setItems] = useState<ESGChallenge[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    challenges.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Challenges</h1>
          <p className="text-muted-foreground">Participate in sustainability challenges and earn points.</p>
        </div>
        <Button>New Challenge</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((c) => (
          <Card key={c.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="text-base">{c.name}</CardTitle>
                <Badge variant="secondary" className="mt-1">{c.challenge_type.replace('_', ' ')}</Badge>
              </div>
              <Badge variant={stateColors[c.state]}>{c.state}</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Period</span>
                  <span>{c.start_date} → {c.end_date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Points</span>
                  <span className="font-medium">{c.points_reward} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Participants</span>
                  <span>{c.participation_count}</span>
                </div>
                {c.state === 'active' && (
                  <Button size="sm" className="w-full mt-2">Join Challenge</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && !loading && (
          <p className="col-span-full text-center text-muted-foreground py-12">No challenges available.</p>
        )}
        {loading && <p className="text-muted-foreground">Loading...</p>}
      </div>
    </div>
  )
}
