/* Represents a row containing currency selection and amount input */
function CurrencyRow({
  label,
  currency,
  amount,
  currencies,
  onCurrencyChange,
  onAmountChange,
}) {
  return (
    <div className='mb-3'>
      <label className='form-label fw-semibold'>{label}</label>

      <div className='row g-2'>
        {/* Currency dropdown */}
        <div className='col-5'>
          <select
            className='form-select'
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value)}>
            {currencies.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </div>

        {/* Amount input */}
        <div className='col-7'>
          <input
            type='number'
            min='0'
            className='form-control text-end'
            placeholder='0'
            value={amount}
            onChange={(e) => onAmountChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default CurrencyRow;
