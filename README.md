# Loan EMI Calculator

A responsive React application that estimates a loan's monthly EMI, total interest, and total repayment using the standard reducing-balance formula.

## Features

- Inputs for loan amount (INR), annual interest rate, and tenure in years
- Live calculation as values change
- Validation for empty, negative, non-numeric, and out-of-range values
- Handles a 0% interest rate without dividing by zero
- Displays monthly EMI, total interest, total payment, and number of instalments
- Responsive layout and accessible labels/error messages

## Tech stack

- React 18
- Vite
- JavaScript
- CSS

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For a reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

Where:
- `P` = principal loan amount
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total number of monthly instalments (years × 12)

For a 0% interest rate, EMI is calculated as `P / n`.

## Validation rules

- Loan amount: greater than ₹0 and at most ₹1,00,00,00,000
- Annual interest rate: from 0% to 100%
- Tenure: whole number from 1 to 50 years

## Notes

This is an estimate for demonstration purposes. Processing fees, insurance, taxes, and lender-specific rounding are not included.
