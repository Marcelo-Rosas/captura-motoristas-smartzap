import { MOCK_LOGS } from '@/lib/data'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { RefreshCw, Code, CheckCircle, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Integrations() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Integrações & Logs
          </h1>
          <p className="text-muted-foreground">
            Configuração de APIs e monitoramento de eventos.
          </p>
        </div>
        <Button>
          <RefreshCw className="mr-2 h-4 w-4" /> Reprocessar Falhas
        </Button>
      </div>

      <Tabs defaultValue="logs" className="w-full">
        <TabsList>
          <TabsTrigger value="logs">Logs de Sistema</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Stream de Eventos</CardTitle>
              <CardDescription>
                Visualização em tempo real das requisições
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[500px]">
                <div className="flex flex-col">
                  {MOCK_LOGS.map((log) => (
                    <div
                      key={log.id}
                      className="border-b last:border-0 p-4 hover:bg-muted/50 transition-colors flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              log.method === 'POST' &&
                                'bg-blue-50 text-blue-700 border-blue-200',
                              log.method === 'WEBHOOK' &&
                                'bg-purple-50 text-purple-700 border-purple-200',
                            )}
                          >
                            {log.method}
                          </Badge>
                          <span className="font-mono text-sm text-muted-foreground">
                            {log.endpoint}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            {log.timestamp.toLocaleTimeString()}
                          </span>
                          {log.status >= 200 && log.status < 300 ? (
                            <Badge className="bg-emerald-500 hover:bg-emerald-600">
                              {log.status} OK
                            </Badge>
                          ) : (
                            <Badge variant="destructive">
                              {log.status} Error
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="bg-muted rounded-md p-2 font-mono text-xs overflow-x-auto">
                        <pre>{JSON.stringify(log.payload, null, 2)}</pre>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="mt-4">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>SmartZap API</CardTitle>
                <CardDescription>
                  Credenciais para envio de mensagens
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="smartzap-key">API Key</Label>
                  <Input
                    id="smartzap-key"
                    type="password"
                    value="sk_live_xxxxxxxxxxxx"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="smartzap-url">Instance URL</Label>
                  <Input
                    id="smartzap-url"
                    value="https://api.smartzap.com/v1/instance/123"
                    readOnly
                  />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Label htmlFor="active-smartzap">
                    Ativar Envio Automático
                  </Label>
                  <Switch id="active-smartzap" defaultChecked />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Destino de Dados</CardTitle>
                <CardDescription>
                  Onde os dados dos motoristas serão salvos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between border-b pb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-blue-100 rounded flex items-center justify-center">
                      <Code className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="grid gap-0.5">
                      <Label className="text-base">Airtable</Label>
                      <span className="text-xs text-muted-foreground">
                        Sincronização bidirecional
                      </span>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-green-100 rounded flex items-center justify-center">
                      <Code className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="grid gap-0.5">
                      <Label className="text-base">Google Sheets</Label>
                      <span className="text-xs text-muted-foreground">
                        Backup de segurança
                      </span>
                    </div>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
