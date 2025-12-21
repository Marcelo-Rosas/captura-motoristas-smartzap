import { useState } from 'react'
import { MOCK_DRIVERS, Driver } from '@/lib/data'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { MoreHorizontal, Search, FileDown, RefreshCw, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

export default function Submissions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredDrivers = MOCK_DRIVERS.filter((driver) => {
    const matchesSearch =
      driver.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      driver.whatsapp.includes(searchTerm) ||
      driver.vehicleType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || driver.status.toLowerCase() === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Submissões</h1>
          <p className="text-muted-foreground">
            Gerencie os cadastros de motoristas recebidos.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <FileDown className="h-4 w-4" /> Exportar CSV
          </Button>
          <Button variant="outline" size="icon">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome, telefone ou veículo..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="verified">Verificado</SelectItem>
                <SelectItem value="rejected">Rejeitado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Motorista</TableHead>
                  <TableHead>WhatsApp</TableHead>
                  <TableHead>Veículo</TableHead>
                  <TableHead>Capacidade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Integração</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredDrivers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center">
                      Nenhum motorista encontrado.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredDrivers.map((driver) => (
                    <TableRow key={driver.id}>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span>{driver.fullName}</span>
                          <span className="text-xs text-muted-foreground">
                            {driver.regions[0]}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <a
                          href={`https://wa.me/${driver.whatsapp.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-primary transition-colors"
                        >
                          {driver.whatsapp}
                        </a>
                      </TableCell>
                      <TableCell>
                        {driver.vehicleType}{' '}
                        <span className="text-muted-foreground text-xs">
                          ({driver.bodyType})
                        </span>
                      </TableCell>
                      <TableCell>{driver.capacityPallets} plts</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            driver.status === 'Verified' &&
                              'bg-emerald-50 text-emerald-700 border-emerald-200',
                            driver.status === 'Rejected' &&
                              'bg-red-50 text-red-700 border-red-200',
                            driver.status === 'Pending' &&
                              'bg-yellow-50 text-yellow-700 border-yellow-200',
                          )}
                        >
                          {driver.status === 'Verified' && 'Verificado'}
                          {driver.status === 'Rejected' && 'Rejeitado'}
                          {driver.status === 'Pending' && 'Pendente'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              'h-2 w-2 rounded-full',
                              driver.integrationStatus === 'Sent' &&
                                'bg-emerald-500',
                              driver.integrationStatus === 'Pending' &&
                                'bg-yellow-500',
                              driver.integrationStatus === 'Error' &&
                                'bg-red-500',
                            )}
                          />
                          <span className="text-sm">
                            {driver.integrationStatus === 'Sent' && 'Enviado'}
                            {driver.integrationStatus === 'Pending' && 'Fila'}
                            {driver.integrationStatus === 'Error' && 'Erro'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Abrir menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                              <Link
                                to={`/drivers/${driver.id}`}
                                className="flex items-center cursor-pointer"
                              >
                                <Eye className="mr-2 h-4 w-4" /> Ver Detalhes
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer">
                              <RefreshCw className="mr-2 h-4 w-4" /> Reenviar
                              SmartZap
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
