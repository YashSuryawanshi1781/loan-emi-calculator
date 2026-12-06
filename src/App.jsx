import React, { useMemo, useState } from "react";
const initialValues = { amount: "500000", rate: "8.5", tenure: "5" };

function calculateEmi(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return { emi, totalPayment: principal, totalInterest: 0 };
  }

  const factor = (1 + monthlyRate) ** months;
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;

  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const parsed = {
    amount: Number(values.amount),
    rate: Number(values.rate),
    tenure: Number(values.tenure),
  };

  function validate(nextValues = values) {
    const nextErrors = {};
    const amount = Number(nextValues.amount);
    const rate = Number(nextValues.rate);
    const tenure = Number(nextValues.tenure);

    if (
      nextValues.amount.trim() === "" ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      nextErrors.amount = "Enter a loan amount greater than 0.";
    } else if (amount > 1000000000) {
      nextErrors.amount = "Loan amount must be ₹1,00,00,00,000 or less.";
    }

    if (nextValues.rate.trim() === "" || !Number.isFinite(rate) || rate < 0) {
      nextErrors.rate = "Enter an interest rate of 0% or more.";
    } else if (rate > 100) {
      nextErrors.rate = "Interest rate cannot exceed 100%.";
    }

    if (
      nextValues.tenure.trim() === "" ||
      !Number.isInteger(tenure) ||
      tenure <= 0
    ) {
      nextErrors.tenure = "Enter a whole number of years greater than 0.";
    } else if (tenure > 50) {
      nextErrors.tenure = "Tenure cannot exceed 50 years.";
    }

    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);
    setErrors(validate(nextValues));
  }

  const result = useMemo(() => {
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length) return null;
    return calculateEmi(parsed.amount, parsed.rate, parsed.tenure);
  }, [values.amount, values.rate, values.tenure]);

  const hasErrors = Object.keys(errors).length > 0;

  function handleReset() {
    setValues({ amount: "", rate: "", tenure: "" });
    setErrors({});
  }

  return (
    <main className="page-shell">
      <section className="calculator" aria-labelledby="page-title">
        <header className="header">
          <div className="brand-mark" aria-hidden="true">
            ₹
          </div>
          <div>
            <p className="eyebrow">PLAN YOUR BORROWING</p>
            <h1 id="page-title">Loan EMI Calculator</h1>
            <p className="subtitle">
              Get a clear picture of your monthly loan commitment.
            </p>
          </div>
        </header>

        <div className="content-grid">
          <form
            className="input-panel"
            onSubmit={(event) => event.preventDefault()}
            noValidate
          >
            <div className="panel-heading">
              <h2>Loan details</h2>
              <button
                className="reset-button"
                type="button"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>

            <div className="field">
              <label htmlFor="amount">Loan amount</label>
              <div className="input-wrap">
                <span className="prefix" aria-hidden="true">
                  ₹
                </span>
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  min="1"
                  max="1000000000"
                  step="1000"
                  inputMode="decimal"
                  value={values.amount}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={
                    errors.amount ? "amount-error" : "amount-hint"
                  }
                />
              </div>
              {errors.amount ? (
                <p className="error" id="amount-error" role="alert">
                  {errors.amount}
                </p>
              ) : (
                <p className="hint" id="amount-hint">
                  Enter an amount in Indian rupees.
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate</label>
              <div className="input-wrap">
                <input
                  id="rate"
                  name="rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  inputMode="decimal"
                  value={values.rate}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.rate)}
                  aria-describedby={errors.rate ? "rate-error" : "rate-hint"}
                />
                <span className="suffix" aria-hidden="true">
                  %
                </span>
              </div>
              {errors.rate ? (
                <p className="error" id="rate-error" role="alert">
                  {errors.rate}
                </p>
              ) : (
                <p className="hint" id="rate-hint">
                  Use 0 if the loan has no interest.
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure</label>
              <div className="input-wrap">
                <input
                  id="tenure"
                  name="tenure"
                  type="number"
                  min="1"
                  max="50"
                  step="1"
                  inputMode="numeric"
                  value={values.tenure}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.tenure)}
                  aria-describedby={
                    errors.tenure ? "tenure-error" : "tenure-hint"
                  }
                />
                <span className="suffix">Years</span>
              </div>
              {errors.tenure ? (
                <p className="error" id="tenure-error" role="alert">
                  {errors.tenure}
                </p>
              ) : (
                <p className="hint" id="tenure-hint">
                  Choose a whole number from 1 to 50.
                </p>
              )}
            </div>
            <p className="fine-print">
              This estimate is for illustration. Actual lender charges may vary.
            </p>
          </form>

          <section
            className="result-panel"
            aria-live="polite"
            aria-label="EMI calculation result"
          >
            <div className="result-top">
              <span className="result-label">YOUR MONTHLY EMI</span>
              <span className="result-icon" aria-hidden="true">
                ↗
              </span>
            </div>
            <p className="emi-value">
              {result ? formatCurrency(result.emi) : "—"}
            </p>
            <p className="result-caption">
              {result
                ? "Estimated amount payable every month"
                : "Enter valid loan details to see your EMI."}
            </p>

            <div className="result-divider" />
            <div className="summary-row">
              <span>Total interest</span>
              <strong>
                {result ? formatCurrency(result.totalInterest) : "—"}
              </strong>
            </div>
            <div className="summary-row">
              <span>Total payment</span>
              <strong>
                {result ? formatCurrency(result.totalPayment) : "—"}
              </strong>
            </div>
            <div className="summary-row">
              <span>Number of payments</span>
              <strong>{result ? `${parsed.tenure * 12} months` : "—"}</strong>
            </div>

            {result && (
              <div
                className="payment-bar"
                aria-label={`Principal ${Math.round((parsed.amount / result.totalPayment) * 100)} percent, interest ${Math.round((result.totalInterest / result.totalPayment) * 100)} percent`}
              >
                <div
                  className="principal-bar"
                  style={{
                    width: `${(parsed.amount / result.totalPayment) * 100}%`,
                  }}
                />
                <div className="interest-bar" />
              </div>
            )}
            {result && (
              <div className="legend">
                <span>
                  <i className="dot principal-dot" /> Principal
                </span>
                <span>
                  <i className="dot interest-dot" /> Interest
                </span>
              </div>
            )}
          </section>
        </div>
        <footer>
          Calculated using the standard reducing-balance EMI formula.
        </footer>
      </section>
    </main>
  );
}
