import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import {
  Users,
  Truck,
  CheckCircle,
  MapPin,
  ArrowUpRight,
  Activity,
  ArrowRight,
} from 'lucide-react'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart'
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { MOCK_DRIVERS } from '@/lib/data'
import { Badge } from '@/components/ui/badge'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Index() {
  const totalDrivers = MOCK_DRIVERS.length
  const newSubmissions = MOCK_DRIVERS.filter(
    (d) => d.status === 'Pending',
  ).length
  const regionsActive = new Set(MOCK_DRIVERS.flatMap((d) => d.regions)).size

  // Data for Charts
  const regionData = [
    { region: 'SP', count: 120 },
    { region: 'RJ', count: 45 },
    { region: 'MG', count: 32 },
    { region: 'PR', count: 28 },
    { region: 'SC', count: 15 },
  ]

  const vehicleData = [
    { type: 'Van', count: 45, fill: 'hsl(var(--chart-1))' },
    { type: 'Truck', count: 30, fill: 'hsl(var(--chart-2))' },
    { type: 'Fiorino', count: 55, fill: 'hsl(var(--chart-3))' },
    { type: 'VUC', count: 20, fill: 'hsl(var(--chart-4))' },
    { type: 'Carreta', count: 10, fill: 'hsl(var(--chart-5))' },
  ]

  const chartConfig = {
    count: {
      label: 'Motoristas',
      color: 'hsl(var(--primary))',
    },
    Van: { label: 'Van', color: 'hsl(var(--chart-1))' },
    Truck: { label: 'Truck', color: 'hsl(var(--chart-2))' },
    Fiorino: { label: 'Fiorino', color: 'hsl(var(--chart-3))' },
    VUC: { label: 'VUC', color: 'hsl(var(--chart-4))' },
    Carreta: { label: 'Carreta', color: 'hsl(var(--chart-5))' },
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Motoristas
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDrivers + 1240}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="text-emerald-500 font-medium flex items-center">
                +12%
              </span>{' '}
              desde o último mês
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Novas Submissões
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{newSubmissions + 12}</div>
            <p className="text-xs text-muted-foreground">Nas últimas 24h</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              SmartZap Entregues
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">98.5%</div>
            <p className="text-xs text-muted-foreground">Taxa de sucesso</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Regiões Ativas
            </CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{regionsActive + 5}</div>
            <p className="text-xs text-muted-foreground">Em operação</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Motoristas por Região</CardTitle>
            <CardDescription>
              Distribuição geográfica da frota ativa
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart
                data={regionData}
                margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="region"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={10}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="count"
                  fill="hsl(var(--primary))"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>Tipos de Veículo</CardTitle>
            <CardDescription>Composição da frota</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <PieChart>
                <Pie
                  data={vehicleData}
                  dataKey="count"
                  nameKey="type"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                >
                  {vehicleData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <ChartLegend
                  content={<ChartLegendContent nameKey="type" />}
                  className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/4 [&>*]:justify-center"
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Atividade Recente</CardTitle>
              <CardDescription>
                Últimas submissões de formulário
              </CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm" className="gap-1">
              <Link to="/submissions">
                Ver tudo <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {MOCK_DRIVERS.map((driver) => (
                <div
                  key={driver.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {driver.fullName.charAt(0)}
                    </div>
                    <div className="grid gap-1">
                      <p className="text-sm font-medium leading-none">
                        {driver.fullName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {driver.vehicleType} • {driver.regions[0]}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        driver.status === 'Verified' ? 'secondary' : 'default'
                      }
                      className={cn(
                        driver.status === 'Verified' &&
                          'bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25',
                      )}
                    >
                      {driver.status === 'Verified' ? 'Verificado' : 'Pendente'}
                    </Badge>
                    <Button asChild size="sm" variant="outline">
                      <Link to={`/drivers/${driver.id}`}>Ver</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Saúde da Integração</CardTitle>
            <CardDescription>Monitoramento de APIs</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="font-medium text-sm">SmartZap API</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                99.9% Uptime
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Taxa de Erro (1h)</span>
                <span>0.01%</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[99%]" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                <span className="font-medium text-sm">Meta WhatsApp</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                Normal
              </span>
            </div>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-2">
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-400"></span>
                <span className="font-medium text-sm">Airtable Sync</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                Lento
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
