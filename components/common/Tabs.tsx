"use client"

import {
  Tabs as ShadcnTabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

const Tabs = Object.assign(ShadcnTabs, {
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
})

export default Tabs
