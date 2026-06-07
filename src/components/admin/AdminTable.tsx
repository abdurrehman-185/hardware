"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";

export function AdminTable({ title, rows }: { title: string; rows: Record<string, unknown>[] }) {
  const [active, setActive] = useState<Record<string, unknown> | null>(null);
  const keys = Array.from(new Set(rows.flatMap((row) => Object.keys(row)))).slice(0, 5);
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black">{title}</h2>
        <span className="rounded bg-slate-100 px-2 py-1 text-xs font-black">{rows.length}</span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-slate-100 text-xs uppercase text-muted">
            <tr>{keys.map((key) => <th className="px-3 py-2" key={key}>{key}</th>)}<th className="px-3 py-2">Action</th></tr>
          </thead>
          <tbody>
            {rows.length ? rows.map((row, index) => (
              <tr key={index} className="border-t border-slate-100">
                {keys.map((key) => <td className="max-w-[180px] truncate px-3 py-2" key={key}>{String(row[key] ?? "")}</td>)}
                <td className="px-3 py-2"><button className="font-black text-accent" onClick={() => setActive(row)}>View</button></td>
              </tr>
            )) : <tr><td className="px-3 py-5 text-muted" colSpan={keys.length + 1}>No demo data yet.</td></tr>}
          </tbody>
        </table>
      </div>
      <Modal open={Boolean(active)} title={`${title} details`} onClose={() => setActive(null)}>
        <pre className="overflow-auto rounded bg-slate-950 p-4 text-xs text-white">{JSON.stringify(active, null, 2)}</pre>
      </Modal>
    </section>
  );
}
