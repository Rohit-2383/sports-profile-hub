import * as React from "react"

import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type FieldContextValue = {
  id: string
  descriptionId: string
  errorId: string
  hasError: boolean
}

const FieldContext = React.createContext<FieldContextValue | null>(null)

function useFieldContext(slot: string) {
  const ctx = React.useContext(FieldContext)
  if (!ctx) {
    throw new Error(`<Field.${slot}> must be rendered inside <Field>`)
  }
  return ctx
}

type FieldRootProps = React.ComponentProps<"div"> & {
  id?: string
  invalid?: boolean
}

function FieldRoot({
  id,
  invalid = false,
  className,
  children,
  ...props
}: FieldRootProps) {
  const generatedId = React.useId()
  const fieldId = id ?? generatedId

  const value = React.useMemo<FieldContextValue>(
    () => ({
      id: fieldId,
      descriptionId: `${fieldId}-description`,
      errorId: `${fieldId}-error`,
      hasError: invalid,
    }),
    [fieldId, invalid]
  )

  return (
    <FieldContext.Provider value={value}>
      <div
        data-slot="field"
        data-invalid={invalid || undefined}
        className={cn("flex flex-col gap-1.5", className)}
        {...props}
      >
        {children}
      </div>
    </FieldContext.Provider>
  )
}

function FieldLabel({
  className,
  ...props
}: React.ComponentProps<"label">) {
  const { id } = useFieldContext("Label")
  return (
    <label
      htmlFor={id}
      data-slot="field-label"
      className={cn("text-sm font-medium text-foreground", className)}
      {...props}
    />
  )
}

function FieldControl(props: React.ComponentProps<typeof Input>) {
  const { id, descriptionId, errorId, hasError } = useFieldContext("Control")
  return (
    <Input
      id={id}
      aria-invalid={hasError || undefined}
      aria-describedby={
        [hasError ? errorId : null, descriptionId].filter(Boolean).join(" ") ||
        undefined
      }
      {...props}
    />
  )
}

function FieldDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  const { descriptionId } = useFieldContext("Description")
  return (
    <p
      id={descriptionId}
      data-slot="field-description"
      className={cn("text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function FieldError({
  className,
  children,
  ...props
}: React.ComponentProps<"p">) {
  const { errorId, hasError } = useFieldContext("Error")
  if (!hasError || !children) return null
  return (
    <p
      id={errorId}
      role="alert"
      data-slot="field-error"
      className={cn("text-xs text-destructive", className)}
      {...props}
    >
      {children}
    </p>
  )
}

const Field = Object.assign(FieldRoot, {
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
})

export default Field
