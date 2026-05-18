"use client"

import * as React from "react"

import {
  Sheet as ShadcnSheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

type DrawerProps = React.ComponentProps<typeof ShadcnSheet>

function DrawerRoot({ children, ...props }: DrawerProps) {
  return <ShadcnSheet {...props}>{children}</ShadcnSheet>
}

function DrawerBody({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return <div data-slot="drawer-body" className={className} {...props} />
}

const Drawer = Object.assign(DrawerRoot, {
  Trigger: SheetTrigger,
  Content: SheetContent,
  Header: SheetHeader,
  Title: SheetTitle,
  Description: SheetDescription,
  Body: DrawerBody,
  Footer: SheetFooter,
  Close: SheetClose,
})

export default Drawer
