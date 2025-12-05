# Exchange Rate Calculator

A modern and responsive exchange‑rate calculator built with **Vite**, **React**, and **Bootstrap**.  
The application allows users to convert between global currencies using real‑time data from the **Frankfurter API**.

## Features

- Real‑time currency conversion using Frankfurter API  
- Dynamic currency list (no hard‑coded values)  
- Swap functionality with icon and click‑feedback  
- Default conversion: USD → INR  
- Fully responsive layout with a stable max‑width container  
- Clean separation of logic and UI through modular components  
- Error‑handling, loading states, and reliable API fallback logic

## Technology Stack

- **React** (Vite + JSX)
- **Bootstrap** for layout, responsiveness, and UI utilities  
- **Bootstrap Icons** for modern swap icon  
- **JavaScript (ES Modules)**  
- **Frankfurter API** for exchange‑rate data

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/exchange-rate-calculator.git
cd exchange-rate-calculator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173/
```

## Build for Production

```bash
npm run build
```

The optimized build will be available inside the `dist` directory.

## Folder Structure

```
src/
  components/
    ExchangeCalculator.jsx
    CurrencyRow.jsx
    RateDisplay.jsx
  utils/
    fetchRate.js
  assets/
    money.png
  App.jsx
  main.jsx
```

This structure ensures clarity and maintainability by isolating UI, business logic, and assets.

## API Usage

This project uses the **Frankfurter API**, an open‑source and reliable currency API.

Endpoints used:

- Retrieve currency list:  
  `https://api.frankfurter.app/currencies`

- Retrieve latest conversion rate:  
  `https://api.frankfurter.app/latest?from=USD&to=INR`

## Customization

You can adjust:

- Default currencies  
- Button styles using Bootstrap utilities  
- Max‑width of the main container  
- API endpoints (if switching providers)

## License

This project is available for personal, educational, and open‑use modification.
