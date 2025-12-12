"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs"; // ✅ Required
import { cn } from "./utils";

// Root Tabs
export const Tabs = TabsPrimitive.Root;

// TabsList
export const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "flex w-full overflow-x-auto no-scrollbar space-x-2 rounded-lg bg-gray-100 p-1 sm:justify-start",
      className
    )}
    {...props}
  />
));
TabsList.displayName = "TabsList";

// TabsTrigger
export const TabsTrigger = React.forwardRef(({ className, children, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium cursor-pointer",
      "transition-all duration-200",
      "data-[state=active]:bg-white data-[state=active]:shadow-md",
      "focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500",
      className
    )}
    {...props}
  >
    {children}
  </TabsPrimitive.Trigger>
));
TabsTrigger.displayName = "TabsTrigger";

// TabsContent
export const TabsContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("mt-2 w-full", className)}
    {...props}
  >
    {children}
  </TabsPrimitive.Content>
));
TabsContent.displayName = "TabsContent";
