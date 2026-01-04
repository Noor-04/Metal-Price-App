const GOLDAPI_BASE_URL =
  process.env.EXPO_PUBLIC_GOLDAPI_BASE_URL || 'https://www.goldapi.io/api';
const GOLDAPI_KEY = process.env.EXPO_PUBLIC_GOLDAPI_KEY;

const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

const formatTimestamp = (timestampMs) => {
  const date = new Date(timestampMs);
  return {
    date: date.toLocaleDateString(),
    time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
};

export const fetchMetalPrice = async (
  symbol,
  currency = 'INR',
  date // optional historical date in YYYYMMDD
) => {
  if (!symbol) {
    throw new Error('Missing metal symbol');
  }

  if (!GOLDAPI_KEY) {
    throw new Error(
      'GoldAPI key is not configured. Set EXPO_PUBLIC_GOLDAPI_KEY.'
    );
  }

  const encodedSymbol = encodeURIComponent(symbol);
  const encodedCurrency = encodeURIComponent(currency);
  const endpoint = date
    ? `${GOLDAPI_BASE_URL}/${encodedSymbol}/${encodedCurrency}/${date}`
    : `${GOLDAPI_BASE_URL}/${encodedSymbol}/${encodedCurrency}`;

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: {
      'x-access-token': GOLDAPI_KEY,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `GoldAPI request failed (${response.status}): ${
        errorBody || 'Unknown error'
      }`
    );
  }

  const payload = await response.json();

  const price = Number(payload.price ?? payload.ask ?? payload.bid);
  const open = Number(payload.open_price ?? payload.prev_close_price ?? price);
  const close = Number(
    payload.prev_close_price ?? payload.close_price ?? price
  );
  const timestampMs = payload.timestamp
    ? Number(payload.timestamp) * 1000
    : Date.now();
  const { date: formattedDate, time } = formatTimestamp(timestampMs);

  return {
    price,
    open,
    close,
    date: formattedDate,
    time,
    currency,
    currencySymbol: CURRENCY_SYMBOLS[currency] || currency,
    raw: payload,
  };
};
