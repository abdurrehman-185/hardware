"use client";

import { Download } from "lucide-react";
import { saveJsonFile } from "@/lib/utils";
import { useApp } from "@/providers/AppProvider";

export function ExportButton({ data }: { data: unknown }) {
  const { toast } = useApp();
  return (
    <button
      className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-black text-white"
      onClick={() => {
        saveJsonFile("buildmate-demo-data.json", data);
        toast("Data exported");
      }}
    >
      <Download className="h-4 w-4" /> Export JSON
    </button>
  );
}
