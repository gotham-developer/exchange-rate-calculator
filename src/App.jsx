import ExchangeCalculator from './components/ExchangeCalculator';
import moneyImage from './assets/money.png';

/* Provides the main layout structure for the application */
function App() {
  return (
    <div className='d-flex justify-content-center align-items-center min-vh-100 bg-light'>
      <div className='w-100 px-3' style={{ maxWidth: '480px' }}>
        <div className='card shadow-sm border-0'>
          <div className='card-body p-4'>
            {/* Header */}
            <div className='text-center mb-3'>
              <img
                src={moneyImage}
                alt='Currency Illustration'
                className='img-fluid mb-2'
                style={{ maxWidth: '120px' }}
              />
              <h1 className='h4 mb-1 text-primary fw-semibold'>
                Exchange Rate Calculator
              </h1>
              <p className='text-muted mb-0 small'>
                Select currencies and enter amounts to view updated rates.
              </p>
            </div>

            {/* Calculator */}
            <ExchangeCalculator />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
