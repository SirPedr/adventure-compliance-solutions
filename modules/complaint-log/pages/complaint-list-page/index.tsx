"use client";

import { useMemo } from "react";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { ComplaintLogEntry } from "@/consts/schema";
import { ComplaintLogItem } from "../../components/complaint-log-item";
import { Separator } from "@/components/ui/separator";

export const ComplaintListPage = () => {
  const items = useMemo<ComplaintLogEntry[]>(() => {
    if (typeof window === "undefined") return [];
    return JSON.parse(localStorage.getItem("acs:complaint-log") ?? "[]");
  }, []);

  return (
    <Drawer open direction="right">
      <DrawerContent>
        <DrawerTitle className="mb-4">Complaint Log</DrawerTitle>
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              <ComplaintLogItem complaint={item} />
              {index < items.length - 1 && (
                <Separator orientation="horizontal" className="my-4" />
              )}
            </li>
          ))}
        </ul>
      </DrawerContent>
    </Drawer>
  );
};
