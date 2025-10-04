"use client";

import { PanelLeft, LogOut, Moon, Settings, Sun, User } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { SidebarTrigger } from "./ui/sidebar";

function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="p-4 flex items-center justify-between">
      {/* LEFT SIDE  */}
      <SidebarTrigger>
        <PanelLeft />
      </SidebarTrigger>
      {/* RIGHT SIDE */}
      <div className="flex items-center space-x-4">
        <Link href="/" className="hover:text-sky-600">
          Dashboard
        </Link>
        {/* USER MENU */}
        <DropdownMenu>
          <DropdownMenuTrigger className="cursor-pointer">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={cn("cursor-pointer flex items-center", "hover-bg")}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
              <span>{theme === "dark" ? "Light" : "Dark"} Mode</span>
            </DropdownMenuItem>
            <DropdownMenuItem className={cn("cursor-pointer", "hover-bg")}>
              <User /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem className={cn("cursor-pointer", "hover-bg")}>
              <Settings /> Settings
            </DropdownMenuItem>
            <DropdownMenuItem className={cn("cursor-pointer", "hover-bg")}>
              <LogOut /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}

export default Navbar;
