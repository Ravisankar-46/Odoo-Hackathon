import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { policies, type Policy } from '@/api/client'

export default function PoliciesPage() {
  const [items, setItems] = useState<Policy[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    policies.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Policies</h1>
          <p className="text-muted-foreground">View and acknowledge company policies.</p>
        </div>
        <Button>New Policy</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((p) => (
          <Card key={p.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div>
                <CardTitle className="text-base">{p.name}</CardTitle>
                <Badge variant="secondary" className="mt-1">v{p.version}</Badge>
              </div>
              <Badge variant={p.state === 'active' ? 'default' : p.state === 'draft' ? 'secondary' : 'outline'}>
                {p.state}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Effective</span>
                  <span>{p.effective_date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mandatory</span>
                  <span>{p.mandatory ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Acknowledgements</span>
                  <span>{p.acknowledgement_count}</span>
                </div>
                {p.state === 'active' && (
                  <Button size="sm" className="w-full mt-2">Acknowledge</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {items.length === 0 && !loading && (
          <p className="col-span-full text-center text-muted-foreground py-12">No policies published yet.</p>
        )}
      </div>
    </div>
  )
}
