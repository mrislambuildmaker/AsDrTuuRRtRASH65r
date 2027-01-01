"use client";

import { syncAutoModal } from "@/lib/game/autobet";

type AmountFieldProps = { id: string; label: string; min: number; value: string; children?: React.ReactNode };

export default function AmountField({ id, label, min, value, children }: AmountFieldProps) {
  return (
    <div className="ab-field">
      <div className="ab-label">
        <span>{label}</span>
        <span id={`${id}Total`}>0.00 PTS</span>
      </div>
      <div className="ab-row">
        <div className="ab-box">
          <span className="ab-prefix">P</span>
          <input type="number" id={id} defaultValue={value} min={min} onInput={syncAutoModal} />
          <span className="ab-badge" role="img" aria-label="Bangladesh flag" />
        </div>
        {children}
      </div>
    </div>
  );
}
