const VALID_CURRENCIES = ["usd", "eur", "gbp", "inr", "jpy", "aud"];

exports.isValidAmount = (amount) => {
  return typeof amount === "number" && amount > 0 && amount <= 999999;
};

exports.isValidCurrency = (currency) => {
  return (
    typeof currency === "string" &&
    VALID_CURRENCIES.includes(currency.toLowerCase())
  );
};

exports.isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};
