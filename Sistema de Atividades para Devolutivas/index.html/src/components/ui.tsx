import React, { ButtonHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "../lib/utils";

export function Button({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "outline" }) {
  return (
    <button
      className={cn(
        "px-4 py-3 rounded-lg font-medium transition-colors w-full sm:w-auto",
        variant === "primary" ? "bg-emerald-600 text-white hover:bg-emerald-700" :
        variant === "secondary" ? "bg-slate-100 text-slate-900 hover:bg-slate-200" :
        "border border-slate-300 bg-transparent hover:bg-slate-50",
        className
      )}
      {...props}
    />
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 min-h-[100px]",
        className
      )}
      {...props}
    />
  );
}

export function RadioGroup({ value, onChange, options, vertical = false }: { value: string, onChange: (v: string) => void, options: string[], vertical?: boolean }) {
  return (
    <div className={cn("flex gap-3", vertical ? "flex-col" : "flex-row flex-wrap")}>
      {options.map(opt => (
        <label key={opt} className={cn(
          "flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors flex-1 min-w-[140px]",
          value === opt ? "border-emerald-500 bg-emerald-50 text-emerald-900" : "border-slate-200 hover:border-emerald-200 bg-white"
        )}>
          <div className={cn(
            "w-4 h-4 rounded-full border flex items-center justify-center shrink-0",
             value === opt ? "border-emerald-600" : "border-slate-300"
          )}>
            {value === opt && <div className="w-2.5 h-2.5 bg-emerald-600 rounded-full" />}
          </div>
          <span className="text-sm font-medium">{opt}</span>
        </label>
      ))}
    </div>
  );
}

export function Label({ children, className }: { children: React.ReactNode, className?: string }) {
  return <label className={cn("block text-sm font-semibold text-slate-800 mb-2 mt-4", className)}>{children}</label>;
}
