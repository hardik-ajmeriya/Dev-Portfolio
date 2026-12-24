import { createContext, useContext, useEffect, useState } from 'react';
import { formatINR } from '../data/packagesData';

/**
 * Multi-currency prices: US dollar (default), Indian rupee, euro.
 *
 * Every price on the site is stored once, in rupees (packagesData.js). This
 * converts it for display. The rates are fixed here on purpose — a live rate
 * would make the same package cost a different amount every day, which looks
 * unreliable to a client. Update them a few times a year.
 *
 *   RATES = how many rupees one unit of that currency buys.
 *   Rates as of December 2026: 1 USD ≈ ₹93, 1 EUR ≈ ₹100.
 *
 * Converted prices are rounded to a clean number (nearest 5 under 1,000,
 * nearest 10 above) so they read like a price list, not a conversion.
 *
 * The visitor's choice is remembered in localStorage. The prerendered HTML
 * always shows USD; a saved choice is applied after hydration.
 */
export const RATES = { USD: 93, EUR: 100, INR: 1 };

export const CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD' },
  { code: 'INR', symbol: '₹', label: 'INR' },
  { code: 'EUR', symbol: '€', label: 'EUR' },
];

const STORAGE_KEY = 'ha-currency';
const CurrencyContext = createContext({ currency: 'USD', setCurrency: () => {} });

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState('USD');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && RATES[saved]) setCurrencyState(saved);
    } catch {
      /* storage blocked: stay on USD */
    }
  }, []);

  const setCurrency = (code) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  };

  return <CurrencyContext.Provider value={{ currency, setCurrency }}>{children}</CurrencyContext.Provider>;
}

/** Convert rupees to the chosen currency, rounded to a clean price. */
export function convert(inr, code) {
  if (code === 'INR') return inr;
  const v = inr / RATES[code];
  if (v === 0) return 0;
  const step = v < 1000 ? 5 : 10;
  return Math.max(step, Math.round(v / step) * step);
}

/** "$270", "€250", "₹25,000". */
export function formatMoney(inr, code) {
  if (code === 'INR') return formatINR(inr);
  const sym = CURRENCIES.find((c) => c.code === code).symbol;
  return `${sym}${convert(inr, code).toLocaleString('en-US')}`;
}

/** const { money, symbol, currency } = useMoney(); money(25000) -> "$270" */
export function useMoney() {
  const { currency, setCurrency } = useContext(CurrencyContext);
  const symbol = CURRENCIES.find((c) => c.code === currency).symbol;
  return { currency, setCurrency, symbol, money: (inr) => formatMoney(inr, currency) };
}

/** The $ / ₹ / € switch. `dark` for use on dark backgrounds. */
export function CurrencySwitch({ dark = false, className = '' }) {
  const { currency, setCurrency } = useMoney();
  return (
    <div
      role="radiogroup"
      aria-label="Currency"
      className={`inline-flex rounded-xl p-1 ${dark ? 'bg-white/10' : 'border border-[#e4e1d8] bg-white'} ${className}`}
    >
      {CURRENCIES.map((c) => {
        const on = c.code === currency;
        return (
          <button
            key={c.code}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => setCurrency(c.code)}
            className={`rounded-lg px-2.5 py-1.5 font-display text-xs font-semibold transition-colors ${
              on ? (dark ? 'bg-sun text-coal' : 'bg-coal text-white') : dark ? 'text-white/80 hover:text-white' : 'text-[#4a4a4a] hover:text-coal'
            }`}
          >
            <span aria-hidden="true">{c.symbol} </span>
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
