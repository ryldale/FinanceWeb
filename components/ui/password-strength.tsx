"use client";

import { CheckIcon, XMarkIcon } from "@heroicons/react/16/solid";
import { useMemo } from "react";

type Props = {
  password: string;
};

export function PasswordStrength({ password }: Props) {
  const strength = useMemo(() => {
    let score = 0;

    if (password.length > 5) score++;
    if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score++;
    if (password.length > 10 && /[^A-Za-z0-9]/.test(password)) score++;

    return score; // 0 - 3
  }, [password]);

  const label = ["Too weak", "Weak", "Good", "Strong"][strength];
  const isStrong = strength >= 2;

  const Icon = isStrong ? CheckIcon : XMarkIcon;
  const colorClass = isStrong ? "text-[#006A61]" : "text-[#7A1C1C]";

  return (
    <div className="mt-2 space-y-1">
      {/* BARS */}
      <div className="flex gap-2">
        <div
          className={`h-1 flex-1 rounded ${
            strength === 1
              ? "bg-[#7A1C1C]"
              : strength >= 2
                ? "bg-[#006A61]"
                : "bg-muted"
          }`}
        />

        <div
          className={`h-1 flex-1 rounded ${
            strength >= 2 ? "bg-[#006A61]" : "bg-muted"
          }`}
        />

        <div
          className={`h-1 flex-1 rounded ${
            strength >= 2 ? "bg-[#006A61]" : "bg-muted"
          }`}
        />
      </div>

      {/* LABEL */}
      {password && (
        <p
          className={`flex items-center text-xs text-[#006A61] font-semibold uppercase gap-1.5 ${colorClass}`}
        >
          <Icon
            className={`w-4 h-4 text-white p-0.5 mr rounded-full ${
              isStrong ? "bg-[#006A61]" : "bg-[#7A1C1C]"
            }`}
          />
          {label}
        </p>
      )}
    </div>
  );
}
