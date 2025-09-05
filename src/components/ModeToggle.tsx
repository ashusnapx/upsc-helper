"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ModeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Guard to prevent hydration mismatch: only render icons after mount
  useEffect(() => setMounted(true), []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant='outline'
          size='icon'
          aria-label='Toggle theme'
          className='relative'
        >
          {/* Render placeholder before mount to avoid mismatch */}
          {!mounted ? (
            <div className='h-[1.2rem] w-[1.2rem]' />
          ) : (
            <>
              <Sun
                className={`h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all ${
                  (resolvedTheme ?? theme) === "dark"
                    ? "scale-0 -rotate-90"
                    : ""
                }`}
              />
              <Moon
                className={`absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all ${
                  (resolvedTheme ?? theme) === "dark"
                    ? "rotate-0 scale-100"
                    : ""
                }`}
              />
            </>
          )}
          <span className='sr-only'>Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
