import { useEffect, useState, useCallback } from 'react';
import CurrencyRow from './CurrencyRow';
import RateDisplay from './RateDisplay';
import { fetchCurrencies, fetchExchangeRate } from '../utils/fetchRate';

/* Main calculator component handling state, API calls, and interactions */
function ExchangeCalculator() {
  const [currencies, setCurrencies] = useState([]);
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('INR');

  const [baseAmount, setBaseAmount] = useState('1');
  const [targetAmount, setTargetAmount] = useState('');

  const [rate, setRate] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  /* Loads currency list and applies default USD → INR */
  useEffect(() => {
    async function init() {
      try {
        const codes = await fetchCurrencies();
        setCurrencies(codes);

        // Ensures USD and INR are always selected on first load
        if (codes.includes('USD')) setBaseCurrency('USD');
        if (codes.includes('INR')) setTargetCurrency('INR');
      } catch (err) {
        setError(err.message || 'Currency list unavailable.');
      }
    }

    init();
  }, []);

  /* Performs currency conversion using the selected currencies */
  const calculate = useCallback(
    async (fromBase = true) => {
      if (currencies.length === 0) return;

      try {
        setIsLoading(true);
        setError('');

        /* Fetches rate; returns 1 when both currencies are identical */
        const { rate: r, lastUpdated: updatedAt } = await fetchExchangeRate(
          baseCurrency,
          targetCurrency
        );

        setRate(r);
        setLastUpdated(updatedAt);

        if (fromBase) {
          const parsed = parseFloat(baseAmount);
          if (!isNaN(parsed)) setTargetAmount((parsed * r).toFixed(2));
        } else {
          const parsed = parseFloat(targetAmount);
          if (!isNaN(parsed)) setBaseAmount((parsed / r).toFixed(2));
        }
      } catch (err) {
        setError(err.message || 'Failed to calculate rate.');
      } finally {
        setIsLoading(false);
      }
    },
    [baseAmount, targetAmount, baseCurrency, targetCurrency, currencies]
  );

  /* Recalculates when either currency selection changes */
  useEffect(() => {
    if (currencies.length > 0) {
      calculate(true);
    }
  }, [baseCurrency, targetCurrency, currencies, calculate]);

  /* Constructs final rate text */
  const rateText =
    rate && baseCurrency && targetCurrency
      ? `1 ${baseCurrency} = ${rate} ${targetCurrency}`
      : '';

  return (
    <>
      {/* Input row for base currency */}
      <CurrencyRow
        label='From'
        currency={baseCurrency}
        currencies={currencies}
        amount={baseAmount}
        onCurrencyChange={setBaseCurrency}
        onAmountChange={(val) => {
          setBaseAmount(val);
          calculate(true);
        }}
      />

      {/* Swap button */}
      <div className='d-flex justify-content-center align-items-center mb-3'>
        <button
          className='btn btn-outline-primary px-4 shadow-sm d-flex align-items-center gap-2'
          onClick={() => {
            const prev = baseCurrency;
            setBaseCurrency(targetCurrency);
            setTargetCurrency(prev);
          }}>
          <span className='fw-semibold'>Swap</span>⇅
        </button>
      </div>

      {/* Input row for target currency */}
      <CurrencyRow
        label='To'
        currency={targetCurrency}
        currencies={currencies}
        amount={targetAmount}
        onCurrencyChange={setTargetCurrency}
        onAmountChange={(val) => {
          setTargetAmount(val);
          calculate(false);
        }}
      />

      {/* Display conversion rate and messages */}
      <RateDisplay
        rateText={rateText}
        lastUpdated={lastUpdated}
        isLoading={isLoading}
        error={error}
      />
    </>
  );
}

export default ExchangeCalculator;
