import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { badges, type Badge as BadgeType } from '@/api/client'
import { Award } from 'lucide-react'

const levelColors: Record<string, string> = {
  bronze: 'text-amber-600',
  silver: 'text-slate-400',
  gold: 'text-yellow-500',
  platinum: 'text-cyan-500',
}

export default function BadgesPage() {
  const [items, setItems] = useState<BadgeType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    badges.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Badges</h1>
        <p className="text-muted-foreground">Achievements you can earn through ESG participation.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((b) => (
          <Card key={b.id} className="text-center">
            <CardHeader>
              <div className="flex justify-center mb-2">
                <Award className={`h-12 w-12 ${levelColors[b.level] || 'text-primary'}`} />
              </div>
              <CardTitle className="text-base">{b.name}</CardTitle>
              <CardDescription>{b.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Badge variant="secondary">{b.badge_type.replace('_', ' ')}</Badge>
                <Badge variant="outline" className="ml-1">{b.level}</Badge>
                {b.auto_award && <p className="text-xs text-muted-foreground mt-2">Auto-awarded</p>}
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && !loading && (
          <p className="col-span-full text-center text-muted-foreground py-12">No badges defined yet.</p>
        )}
      </div>
    </div>
  )
}
