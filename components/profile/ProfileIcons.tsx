const path = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export const ICONS = {
  gift: path("M4 9h16v3H4zM6 12v9h12v-9M12 9v12M12 9C9 3 5 6 8 9M12 9c3-6 7-3 4 0"),
  bell: path("M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4"),
  earn: path("M6 3h8l4 4v5M6 3v18h6M9 11h5M9 15h3M17 15a3 3 0 1 0 3 4"),
  referral: path("M12 3l7 4v8l-7 6-7-6V7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6"),
  settings: path("M8 3h8l5 9-5 9H8l-5-9zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4"),
  language: path("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c4 5 4 13 0 18-4-5-4-13 0-18"),
  currency: path("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M15 9c-2-2-6-1-5 1s6 1 5 4-4 2-6 1M12 6v12"),
  theme: path("M5 8h14l-4-4M19 16H5l4 4"),
  support: path("M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z"),
  moon: path("M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10"),
  sun: path("M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1"),
};
