import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { csr, type CSR } from '@/api/client'
import { Calendar, MapPin, Users } from 'lucide-react'

export default function CSRPage() {
  const [items, setItems] = useState<CSR[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    csr.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">CSR Activities</h1>
          <p className="text-muted-foreground">Volunteer for CSR events and make a difference.</p>
        </div>
        <Button>New Activity</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <Card key={a.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <CardTitle className="text-base">{a.name}</CardTitle>
              <Badge variant={a.state === 'completed' ? 'outline' : a.state === 'confirmed' ? 'default' : 'secondary'}>
                {a.state}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(a.scheduled_date).toLocaleDateString()}</span>
                </div>
                {a.location && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{a.location}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{a.participation_count} participant{a.participation_count !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-muted-foreground">Points</span>
                  <span className="font-medium">{a.points_reward} pts</span>
                </div>
                {a.state !== 'completed' && a.state !== 'cancelled' && (
                  <Button size="sm" className="w-full mt-2">Register</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && !loading && (
          <p className="col-span-full text-center text-muted-foreground py-12">No CSR activities planned yet.</p>
        )}
      </div>
    </div>
  )
}
