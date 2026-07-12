import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { carbon, type CarbonRecord } from '@/api/client'

export default function CarbonRecordsPage() {
  const [items, setItems] = useState<CarbonRecord[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    carbon.list().then(setItems).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const totalFootprint = items.reduce((s, r) => s + r.carbon_footprint, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Carbon Records</h1>
          <p className="text-muted-foreground">Track your environmental impact.</p>
        </div>
        <Button>New Record</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{items.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Carbon Footprint</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalFootprint.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{items.filter(r => r.state === 'confirmed').length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Footprint</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((r) => (
                <TableRow key={r.id}>
                  <TableCell>{r.record_date}</TableCell>
                  <TableCell className="capitalize">{r.source_type}</TableCell>
                  <TableCell>{r.quantity}</TableCell>
                  <TableCell className="font-medium">{r.carbon_footprint.toFixed(2)}</TableCell>
                  <TableCell>{r.employee_id?.name || '-'}</TableCell>
                  <TableCell><Badge variant={r.state === 'confirmed' ? 'default' : 'secondary'}>{r.state}</Badge></TableCell>
                </TableRow>
              ))}
              {items.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">No records yet.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
