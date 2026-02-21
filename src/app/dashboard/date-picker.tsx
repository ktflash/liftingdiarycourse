"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface DatePickerProps {
  value: string; // YYYY-MM-DD
  onChange?: (date: string) => void;
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (onChange) {
      onChange(e.target.value);
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", e.target.value);
    router.push(`/dashboard?${params.toString()}`);
  }

  return (
    <input
      type="date"
      value={value}
      onChange={handleChange}
      className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
    />
  );
}
