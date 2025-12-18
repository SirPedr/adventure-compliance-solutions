"use client";

import { useState } from "react";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";

export const ComplaintListPage = () => {
  const [items] = useState(() => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem("complaints") ?? "[]");
  });

  return (
    <Drawer open direction="right">
      <DrawerContent>
        <DrawerTitle>Complaint Log</DrawerTitle>
      </DrawerContent>
    </Drawer>
  );
};
