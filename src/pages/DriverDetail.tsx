import { useParams, Link } from 'react-router-dom'
import { MOCK_DRIVERS } from '@/lib/data'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  MessageSquare,
  Edit,
  Trash2,
  Truck,
  User,
  MapPin,
  Calendar,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'

export default function DriverDetail() {
  const { id } = useParams()
  const driver = MOCK_DRIVERS.find((d) => d.id === id) || MOCK_DRIVERS[0] // Fallback for demo

  if (!driver) return <div>Motorista não encontrado</div>

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/submissions">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            {driver.fullName}
            <Badge
              variant={driver.status === 'Verified' ? 'secondary' : 'default'}
              className="ml-2"
            >
              {driver.status}
            </Badge>
          </h1>
          <p className="text-muted-foreground text-sm">
            ID: {driver.id} • Cadastrado em{' '}
            {driver.registeredAt.toLocaleDateString()}
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <Button className="bg-[#25D366] hover:bg-[#128C7E] text-white">
            <MessageSquare className="mr-2 h-4 w-4" /> WhatsApp
          </Button>
          <Button variant="outline">
            <Edit className="mr-2 h-4 w-4" /> Editar
          </Button>
          <Button variant="destructive" size="icon">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          {/* Personal Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-5 w-5 text-primary" /> Dados Pessoais
              </CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  Nome Completo
                </span>
                <p className="font-medium">{driver.fullName}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  WhatsApp
                </span>
                <p className="font-mono text-sm">{driver.whatsapp}</p>
              </div>
              <div className="space-y-1 sm:col-span-2">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  Observações
                </span>
                <p className="text-sm bg-muted p-3 rounded-md">
                  {driver.notes || 'Nenhuma observação registrada.'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Truck className="h-5 w-5 text-primary" /> Veículo e Operação
              </CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-3 gap-6">
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  Tipo de Veículo
                </span>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-blue-100 rounded-md flex items-center justify-center text-blue-600">
                    <Truck className="h-4 w-4" />
                  </div>
                  <p className="font-medium">{driver.vehicleType}</p>
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  Carroceria
                </span>
                <p className="font-medium">{driver.bodyType}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  Capacidade
                </span>
                <p className="font-medium">{driver.capacityPallets} Pallets</p>
              </div>
              <div className="space-y-1 sm:col-span-3">
                <span className="text-xs text-muted-foreground font-medium uppercase">
                  Regiões Atendidas
                </span>
                <div className="flex flex-wrap gap-2 mt-1">
                  {driver.regions.map((r) => (
                    <Badge
                      key={r}
                      variant="outline"
                      className="flex items-center gap-1"
                    >
                      <MapPin className="h-3 w-3" /> {r}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {/* Timeline */}
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg">Linha do Tempo</CardTitle>
              <CardDescription>Histórico de integração</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative border-l border-border ml-3 space-y-8 pb-4">
                <div className="relative pl-6">
                  <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium">
                      Formulário Submetido
                    </span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3" />{' '}
                      {driver.registeredAt.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="relative pl-6">
                  <span
                    className={cn(
                      'absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-background',
                      driver.integrationStatus !== 'Pending'
                        ? 'bg-emerald-500'
                        : 'bg-muted',
                    )}
                  />
                  <div className="flex flex-col gap-1">
                    <span
                      className={cn(
                        'text-sm font-medium',
                        driver.integrationStatus === 'Pending' &&
                          'text-muted-foreground',
                      )}
                    >
                      Enviado para Airtable
                    </span>
                    {driver.integrationStatus !== 'Pending' && (
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> +2s
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative pl-6">
                  <span
                    className={cn(
                      'absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full ring-4 ring-background',
                      driver.integrationStatus === 'Sent'
                        ? 'bg-emerald-500'
                        : driver.integrationStatus === 'Error'
                          ? 'bg-red-500'
                          : 'bg-muted',
                    )}
                  />
                  <div className="flex flex-col gap-1">
                    <span
                      className={cn(
                        'text-sm font-medium',
                        driver.integrationStatus === 'Pending' &&
                          'text-muted-foreground',
                        driver.integrationStatus === 'Error' && 'text-red-500',
                      )}
                    >
                      SmartZap Notificação
                    </span>
                    {driver.integrationStatus === 'Sent' && (
                      <Badge
                        variant="outline"
                        className="w-fit text-xs bg-emerald-50 text-emerald-700 border-emerald-200"
                      >
                        Entregue
                      </Badge>
                    )}
                    {driver.integrationStatus === 'Error' && (
                      <Badge variant="destructive" className="w-fit text-xs">
                        Falha no Envio
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="relative pl-6">
                  <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-muted ring-4 ring-background" />
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-medium text-muted-foreground">
                      Resposta do Motorista
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Aguardando...
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
