import * as React from "react"

import { Button as ShadcnButton, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ShadcnButtonProps = React.ComponentProps<typeof ShadcnButton>

type ButtonProps = ShadcnButtonProps & {
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  loading?: boolean
}

function ButtonRoot({
  children,
  leftIcon,
  rightIcon,
  loading = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  return (
    <ShadcnButton
      disabled={disabled || loading}
      data-loading={loading || undefined}
      className={cn(className)}
      {...props}
    >
      {leftIcon ? (
        <span data-icon="inline-start" aria-hidden>
          {leftIcon}
        </span>
      ) : null}
      {children}
      {rightIcon ? (
        <span data-icon="inline-end" aria-hidden>
          {rightIcon}
        </span>
      ) : null}
    </ShadcnButton>
  )
}

function ButtonGroup({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="button-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

const Button = Object.assign(ButtonRoot, {
  Group: ButtonGroup,
})

export { buttonVariants }
export type { ButtonProps }
export default Button
