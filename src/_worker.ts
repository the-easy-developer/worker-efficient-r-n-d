type Symbol = {
  lastPrice: number;
  askPrice: number;
  askSize: number;
  bidPrice: number;
  bidSize: number;
  symbol: string;
};

const symbolsSubscribed: Record<string, Partial<Symbol>> = {
  SPY: {},
  AAPL: {},
  TSLA: {},
  GOOG: {},
  GOOGL: {},
  MSFT: {},
  BKH: {},
  WAL: {},
  GE: {},
  BNG: {},
};

const fields: (keyof Omit<Symbol, "symbol">)[] = [
  "lastPrice",
  "askPrice",
  "askSize",
  "bidPrice",
  "bidSize",
];
const symbols = Object.keys(symbolsSubscribed);

const sendUpdates = () => {
  setInterval(() => {
    // select symbol
    const symbolIndex = Math.round(Math.random() * (symbols.length - 1));
    const symbol = symbols[symbolIndex];

    // select field(s)
    const fieldIndex = Math.round(Math.random() * (fields.length - 1));
    const field = fields[fieldIndex];

    // if this field does not have a value, put a random value in this field
    const value =
      symbolsSubscribed[symbol][field] ??
      Math.round(Math.random() * 1000);

    // else generate a random delta and add/substract this value from the field's value
    let delta = Math.round(Math.random() * 10);
    delta = Math.round(Math.random() * 1) ? delta : -delta;

    symbolsSubscribed[symbol][field] = Math.round((value + delta) * 1000) / 1000;

    // send updates
    self.postMessage({
      symbol,
      field,
      value: symbolsSubscribed[symbol][field],
    });
  }, 10);
};

let started = false;

self.onmessage = (e) => {
  if (started) {
    return;
  }
  started = true;
  sendUpdates();

  console.log("sbk in worker", e);
};
