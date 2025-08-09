"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Icons } from "@/components/icons"
import { Separator } from "@/components/ui/separator"
import { LayoutDashboard, Library } from "lucide-react"
import { Button } from "./ui/button"

export function MainNav() {
  const pathname = usePathname()

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Icons.logo className="w-8 h-8 text-primary" />
          <span className="text-lg font-semibold font-headline">Synapse</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/" legacyBehavior passHref>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/"}
                tooltip="Workspace"
              >
                <a>
                  <LayoutDashboard />
                  <span>Workspace</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/library" legacyBehavior passHref>
              <SidebarMenuButton
                asChild
                isActive={pathname === "/library"}
                tooltip="Library"
              >
                <a>
                  <Library />
                  <span>Library & Cases</span>
                </a>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Separator className="my-2" />
        <div className="p-2 space-y-2">
            <p className="text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
                Need help? Check out our documentation or contact support.
            </p>
            <Button variant="outline" size="sm" className="w-full group-data-[collapsible=icon]:hidden">
                Get Support
            </Button>
        </div>
      </SidebarFooter>
    </>
  )
}
