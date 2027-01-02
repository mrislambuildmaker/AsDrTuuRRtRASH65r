export function GiftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 8h18v3H3zM5 11v10h14V11M9.5 11v10M14.5 11v10M12 8C9 2 4 4 7 8M12 8c3-6 8-4 5 0" />
    </svg>
  );
}

function Box({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      {children}
      <path d="M18 44h44v28H18z" fill="#fff" />
      <path d="M36 44h9v28h-9zM18 54h44v8H18z" fill="#e50539" />
      <path d="M8 45l10-7h44l10 7" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M10 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM70 50l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#fff" />
    </svg>
  );
}

export const ART = {
  instant: (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M68 10L32 48" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
      <path d="M16 38l28 28M20 42l-8 8M26 48l-8 8M32 54l-8 8M38 60l-8 8" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
      <path d="M58 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM28 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff" />
    </svg>
  ),
  daily: (
    <Box>
      {[[30, 26], [52, 28], [41, 38]].map(([x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="11" fill="#facc15" /><circle cx={x} cy={y} r="6" fill="none" stroke="#b45309" strokeWidth="2" /></g>
      ))}
    </Box>
  ),
  weekly: (
    <Box>
      {[-30, -15, 0, 15, 30].map((a) => (
        <rect key={a} x="32" y="14" width="16" height="32" rx="2" fill="#28a745" stroke="#4ade80" transform={`rotate(${a} 40 48)`} />
      ))}
      <circle cx="40" cy="26" r="5" fill="#4ade80" />
    </Box>
  ),
  monthly: (
    <Box>
      {[[30, 30], [50, 16], [52, 36]].map(([x, y]) => (
        <path key={y} d={`M${x - 10} ${y}l5-7h10l5 7-10 11z`} fill="#00bfff" stroke="#bfefff" />
      ))}
    </Box>
  ),
};
