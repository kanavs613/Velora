"use client";

import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="animate-toast fixed bottom-6 left-1/2 z-[90] -translate-x-1/2">
      <div className="flex items-center gap-2.5 rounded-full bg-[#141414] px-5 py-3.5 text-sm font-medium text-white shadow-2xl">
        <CheckCircle2 size={17} className="text-[#d9cbb8]" />
        {toast}
      </div>
    </div>
  );
}
