/* Provides currency list retrieval and exchange rate operations using Frankfurter API */

const BASE_URL = 'https://api.frankfurter.app';

/* Loads all supported currency codes from Frankfurter */
export async function fetchCurrencies() {
  const response = await fetch(`${BASE_URL}/currencies`);
  if (!response.ok) throw new Error('Unable to load currency list.');

  const data = await response.json();
  return Object.keys(data); // returns ["USD", "EUR", "INR", ...]
}

/* Retrieves exchange rate for the given currency pair */
export async function fetchExchangeRate(baseCurrency, targetCurrency) {
  /* Handles identical currency selections without API usage */
  if (baseCurrency === targetCurrency) {
    return {
      rate: 1,
      lastUpdated: new Date().toISOString().split('T')[0],
    };
  }

  const response = await fetch(
    `${BASE_URL}/latest?from=${baseCurrency}&to=${targetCurrency}`
  );

  if (!response.ok) throw new Error('Unable to fetch exchange rate.');

  const data = await response.json();

  return {
    rate: data.rates[targetCurrency],
    lastUpdated: data.date, // Frankfurter returns only the date
  };
}

/* Attempts to detect user's currency (fallback is USD) */
export async function detectUserCurrency() {
  try {
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    return data.currency || 'USD';
  } catch {
    return 'USD';
  }
}
