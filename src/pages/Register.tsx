import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  registrationSchema,
  type RegistrationFormValues,
  VEHICLE_OPTIONS,
  REGIONS_OPTIONS,
} from '@/lib/data'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Check, ChevronRight, ChevronLeft, Loader2, Info } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export default function Register() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      fullName: '',
      whatsapp: '',
      vehicleType: '',
      bodyType: '',
      capacityPallets: 0,
      regions: [],
      notes: '',
      lgpdConsent: false,
    },
    mode: 'onChange',
  })

  const { watch, setValue } = form
  const selectedVehicleType = watch('vehicleType')
  const availableBodies =
    VEHICLE_OPTIONS.find((v) => v.type === selectedVehicleType)?.bodies || []

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 11) value = value.slice(0, 11)

    // Mask: +55 (XX) XXXXX-XXXX
    let formatted = ''
    if (value.length > 0) formatted += '+55 '
    if (value.length > 0) formatted += '(' + value.slice(0, 2)
    if (value.length >= 3) formatted += ') ' + value.slice(2, 7)
    if (value.length >= 8) formatted += '-' + value.slice(7)

    setValue('whatsapp', formatted, { shouldValidate: true })
  }

  const nextStep = async () => {
    let isValid = false
    if (step === 1) {
      isValid = await form.trigger(['fullName', 'whatsapp'])
    } else if (step === 2) {
      isValid = await form.trigger([
        'vehicleType',
        'bodyType',
        'capacityPallets',
      ])
    } else if (step === 3) {
      isValid = await form.trigger(['regions', 'notes'])
    }

    if (isValid) setStep((s) => s + 1)
  }

  const prevStep = () => setStep((s) => s - 1)

  const onSubmit = async (data: RegistrationFormValues) => {
    setIsSubmitting(true)
    // Mock API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log('Form Data:', data)
    setIsSubmitting(false)
    setIsSuccess(true)
    toast.success('Cadastro realizado com sucesso!')
  }

  const progress = (step / 4) * 100

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center animate-fade-in">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
          <Check className="w-12 h-12 text-emerald-600 animate-in zoom-in duration-500" />
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Cadastro Recebido!
        </h1>
        <p className="text-muted-foreground max-w-md mb-8">
          Obrigado, <strong>{form.getValues('fullName')}</strong>. Recebemos
          seus dados. Entraremos em contato via WhatsApp em breve.
        </p>
        <Button onClick={() => window.location.reload()} size="lg">
          Novo Cadastro
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col items-center py-8 px-4 sm:px-6">
      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-in fade-in">
          <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
          <p className="text-lg font-medium">Processando seu cadastro...</p>
        </div>
      )}

      <div className="w-full max-w-lg mb-8">
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-semibold text-primary">
            Passo {step} de 4
          </span>
          <span className="text-sm text-muted-foreground font-medium">
            {Math.round(progress)}%
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="w-full max-w-lg shadow-elevation border-border/60">
        <CardHeader>
          <CardTitle className="text-2xl">
            {step === 1 && 'Dados Pessoais'}
            {step === 2 && 'Dados do Veículo'}
            {step === 3 && 'Detalhes Operacionais'}
            {step === 4 && 'Confirmação e Termos'}
          </CardTitle>
          <CardDescription>
            {step === 1 && 'Informe seus dados de contato para iniciarmos.'}
            {step === 2 && 'Conte-nos sobre seu equipamento de trabalho.'}
            {step === 3 && 'Onde você costuma atuar?'}
            {step === 4 && 'Revise e aceite os termos para finalizar.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Step 1: Personal Info */}
              {step === 1 && (
                <div className="space-y-4 animate-slide-up">
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: João da Silva"
                            className="h-12 text-lg"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>WhatsApp</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <div className="absolute left-3 top-3.5 flex items-center gap-1 border-r pr-2">
                              <span className="text-lg">🇧🇷</span>
                            </div>
                            <Input
                              placeholder="(11) 99999-9999"
                              className="pl-16 h-12 text-lg font-mono tracking-wide"
                              {...field}
                              onChange={handlePhoneChange}
                              maxLength={19}
                            />
                          </div>
                        </FormControl>
                        <FormDescription>
                          Enviaremos uma mensagem de confirmação.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 2: Vehicle Info */}
              {step === 2 && (
                <div className="space-y-4 animate-slide-up">
                  <FormField
                    control={form.control}
                    name="vehicleType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Veículo</FormLabel>
                        <Select
                          onValueChange={(val) => {
                            field.onChange(val)
                            setValue('bodyType', '')
                          }}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="h-12">
                              <SelectValue placeholder="Selecione o tipo" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {VEHICLE_OPTIONS.map((v) => (
                              <SelectItem key={v.type} value={v.type}>
                                {v.type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {selectedVehicleType && (
                    <FormField
                      control={form.control}
                      name="bodyType"
                      render={({ field }) => (
                        <FormItem className="animate-fade-in-down">
                          <FormLabel>Tipo de Carroceria</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="h-12">
                                <SelectValue placeholder="Selecione a carroceria" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {availableBodies.map((body) => (
                                <SelectItem key={body} value={body}>
                                  {body}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}

                  <FormField
                    control={form.control}
                    name="capacityPallets"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Capacidade (Pallets)</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-4">
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              className="h-12 w-12"
                              onClick={() =>
                                field.onChange(
                                  Math.max(0, Number(field.value) - 1),
                                )
                              }
                            >
                              -
                            </Button>
                            <Input
                              type="number"
                              className="h-12 text-center text-lg font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              className="h-12 w-12"
                              onClick={() =>
                                field.onChange(Number(field.value) + 1)
                              }
                            >
                              +
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 3: Operational Info */}
              {step === 3 && (
                <div className="space-y-4 animate-slide-up">
                  <FormField
                    control={form.control}
                    name="regions"
                    render={() => (
                      <FormItem>
                        <FormLabel className="mb-4 block">
                          Regiões de Atuação
                        </FormLabel>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {REGIONS_OPTIONS.map((region) => (
                            <FormField
                              key={region}
                              control={form.control}
                              name="regions"
                              render={({ field }) => {
                                return (
                                  <FormItem
                                    key={region}
                                    className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                                  >
                                    <FormControl>
                                      <Checkbox
                                        checked={field.value?.includes(region)}
                                        onCheckedChange={(checked) => {
                                          return checked
                                            ? field.onChange([
                                                ...field.value,
                                                region,
                                              ])
                                            : field.onChange(
                                                field.value?.filter(
                                                  (value) => value !== region,
                                                ),
                                              )
                                        }}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal cursor-pointer w-full">
                                      {region}
                                    </FormLabel>
                                  </FormItem>
                                )
                              }}
                            />
                          ))}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Observações / Disponibilidade</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Ex: Disponível apenas segundas e terças..."
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}

              {/* Step 4: LGPD and Review */}
              {step === 4 && (
                <div className="space-y-6 animate-slide-up">
                  <div className="bg-muted p-4 rounded-lg space-y-2 text-sm">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Info className="h-4 w-4" /> Resumo do Cadastro
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      <span className="text-muted-foreground">Nome:</span>
                      <span className="font-medium text-right">
                        {watch('fullName')}
                      </span>
                      <span className="text-muted-foreground">Veículo:</span>
                      <span className="font-medium text-right">
                        {watch('vehicleType')} - {watch('bodyType')}
                      </span>
                      <span className="text-muted-foreground">Regiões:</span>
                      <span className="font-medium text-right">
                        {watch('regions').length} selecionadas
                      </span>
                    </div>
                  </div>

                  <FormField
                    control={form.control}
                    name="lgpdConsent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-primary/20 bg-primary/5 p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            Concordo com o processamento dos meus dados
                          </FormLabel>
                          <FormDescription>
                            Autorizo o uso dos meus dados pessoais para fins de
                            cadastro e contato via WhatsApp (SmartZap) conforme
                            a LGPD.
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                  {form.formState.errors.lgpdConsent && (
                    <p className="text-sm font-medium text-destructive animate-pulse">
                      {form.formState.errors.lgpdConsent.message}
                    </p>
                  )}
                </div>
              )}

              <CardFooter className="flex justify-between px-0 pt-4">
                {step > 1 ? (
                  <Button type="button" variant="outline" onClick={prevStep}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Voltar
                  </Button>
                ) : (
                  <div></div>
                )}

                {step < 4 ? (
                  <Button type="button" onClick={nextStep}>
                    Próximo <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
                  >
                    Finalizar Cadastro
                  </Button>
                )}
              </CardFooter>
            </form>
          </Form>
        </CardContent>
      </Card>

      <p className="mt-8 text-xs text-muted-foreground text-center">
        &copy; 2025 SmartZap Logística. Todos os direitos reservados.
      </p>
    </div>
  )
}
