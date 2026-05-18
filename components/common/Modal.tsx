"use client"

import * as React from "react"

import {
  Dialog as ShadcnDialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type ModalProps = React.ComponentProps<typeof ShadcnDialog>

function ModalRoot({ children, ...props }: ModalProps) {
  return <ShadcnDialog {...props}>{children}</ShadcnDialog>
}

function ModalBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div data-slot="modal-body" className={className} {...props} />
}

const Modal = Object.assign(ModalRoot, {
  Trigger: DialogTrigger,
  Portal: DialogPortal,
  Overlay: DialogOverlay,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: ModalBody,
  Footer: DialogFooter,
  Close: DialogClose,
})

export default Modal
