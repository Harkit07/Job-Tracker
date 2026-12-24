"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Kanban, List } from "lucide-react";

export function ViewToggle() {
  const pathname = usePathname();
  const isList = pathname.startsWith("/applications");

  return (
    <div className="inline-flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
      <Link
        href="/board"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium ${
          !isList ? "bg-[#1b253b] text-white" : "text-gray-400 hover:text-white"
        }`}
      >
        <Kanban className="w-3.5 h-3.5" /> Kanban
      </Link>
      <Link
        href="/applications"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium ${
          isList ? "bg-[#1b253b] text-white" : "text-gray-400 hover:text-white"
        }`}
      >
        <List className="w-3.5 h-3.5" /> List
      </Link>
    </div>
  );
}
