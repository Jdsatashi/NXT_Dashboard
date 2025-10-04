"use client";

import {
  Calendar,
  ChevronUp,
  Home,
  Inbox,
  LogOut,
  PanelLeft,
  Search,
  Settings,
  User2,
} from "lucide-react";
import React, { use, useEffect, useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarTrigger,
  useSidebar,
} from "./ui/sidebar";
import Link from "next/link";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";

function AppSidebar() {
  const items = [
    {
      title: "Home",
      href: "/",
      icon: Home,
    },
    {
      title: "Inbox",
      href: "/inbox",
      icon: Inbox,
    },
    {
      title: "Calendar",
      href: "/calendar",
      icon: Calendar,
    },
    {
      title: "Search",
      href: "/search",
      icon: Search,
    },
    {
      title: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  const { open } = useSidebar();
  const { theme, systemTheme } = useTheme();
  const [logoIcon, setLogoIcon] = useState(
    "/comepass-assets/Symbol_Gradient_Blue.png"
  );
  const [logoFull, setLogoFull] = useState(
    "/comepass-assets/Combine_Logo_Blue_Yellow.png"
  );

  useEffect(() => {
    if (theme === "dark") {
      setLogoIcon("/comepass-assets/Symbol_White.png");
      setLogoFull("/comepass-assets/Combine_Logo_White.png");
    } else {
      setLogoIcon("/comepass-assets/Symbol_Black.png");
      setLogoFull("/comepass-assets/Combine_Logo_Black.png");
    }
  }, [theme]);

  return (
    <Sidebar collapsible="icon" side="left">
      <SidebarHeader>
        <SidebarMenu>
          {open ? (
            <Image
              className={cn("", "width-[100%] height-[100%]")}
              src={logoFull}
              alt="Comepass Logo"
              width={100}
              height={100}
            />
          ) : (
            <Image src={logoIcon} alt="Comepass Logo" width={24} height={24} />
          )}
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    className={cn("cursor-pointer", "hover-bg")}
                    asChild
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Celpip webapp</SidebarGroupLabel>
          <Collapsible className="group/collapsible">
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuButton className={cn("", "hover-bg")}>
                  Manage Student Sites
                </SidebarMenuButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <span>Hello World!</span>
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
          <Collapsible className="group/collapsible">
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                <SidebarMenuSubItem>
                  <SidebarMenuButton className={cn("", "hover-bg")}>
                    Manage Lecturer Sites
                  </SidebarMenuButton>
                </SidebarMenuSubItem>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <span>Hello World!</span>
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem className={cn("", "hover-bg")}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="font-medium">
                  <User2 />
                  Jdsatashi
                  <ChevronUp className="ml-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className={cn("cursor-pointer", "hover-bg")}>
                  <User2 /> Profile
                </DropdownMenuItem>
                <DropdownMenuItem className={cn("cursor-pointer", "hover-bg")}>
                  <Settings /> Settings
                </DropdownMenuItem>
                <DropdownMenuItem className={cn("cursor-pointer", "hover-bg")}>
                  <LogOut /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
