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

const blinkUpdates: Record<
  string,
  Partial<Record<keyof Omit<Symbol, "symbol">, string>>
> = {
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

const update = { dataUpdates: {}, blinkUpdates: {}, d: -1 };

let intervalId

const sendUpdates = () => {
  intervalId = setInterval(() => {
    // select symbol
    const symbolIndex = Math.round(Math.random() * (symbols.length - 1));
    const symbol = symbols[symbolIndex];

    const updates: Partial<Symbol> = { symbol };

    // select field(s)
    const totalFields = Math.round(Math.random() * (fields.length - 1)) + 1;

    for (let fieldIndex = 0; fieldIndex < totalFields; ++fieldIndex) {
      const field = fields[fieldIndex];

      // if this field does not have a value, put a random value in this field
      let value =
        symbolsSubscribed[symbol][field] ?? Math.round(Math.random() * 1000);

      // else generate a random delta and add/substract this value from the field's value
      let delta = Math.round(Math.random() * 10);
      delta = Math.round(Math.random() * 1) ? delta : -delta;

      value = value + delta;

      if (symbolsSubscribed[symbol][field] === undefined) {
        blinkUpdates[symbol][field] = "";
      } else {
        blinkUpdates[symbol][field] =
          symbolsSubscribed[symbol][field] < value
            ? "blink-green"
            : "blink-red";
      }

      symbolsSubscribed[symbol][field] = value;
      updates[field] = value;
    }

    update.blinkUpdates = blinkUpdates[symbol];
    update.dataUpdates = updates;
    update.d = (new Date()).getTime();
    // send updates
    self.postMessage(update);
  }, 10);
};

let started = false;

self.onmessage = () => {
  if (started) {
    return;
  }
  started = true;
  sendUpdates();
  setTimeout(() => {
    clearInterval(intervalId);
  }, 5000);
};
