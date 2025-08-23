type Symbol = {
  lP: number;
  aP: number;
  aS: number;
  bP: number;
  bS: number;
  sym: string;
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

const symbolsSent: string[] = [];

const fields: (keyof Omit<Symbol, "sym">)[] = ["lP", "aP", "aS", "bP", "bS"];
const symbols = Object.keys(symbolsSubscribed);

const sendUpdates = () => {
  setInterval(() => {
    // select symbol
    const symbolToUpdateIndex = Math.round(Math.random() * (symbols.length - 1));
    const symbol = symbols[symbolToUpdateIndex];

    // let symbolIndex = symbolsSent.findIndex((s) => s === symbol);
    // if (symbolIndex === -1) {
    //   symbolsSent.push(symbol);
    //   postMessage({
    //     type: "ADD_SYMBOL",
    //     payload: { data: symbol },
    //   });
    //   symbolIndex = symbolsSent.length - 1;
    // }

    // select field(s)
    const fieldIndex = Math.round(Math.random() * (fields.length - 1));
    const field = fields[fieldIndex];

    // if this field does not have a value, put a random value in this field
    const value =
      symbolsSubscribed[symbol][field] ?? Math.round(Math.random() * 1000);

    // else generate a random delta and add/substract this value from the field's value
    let delta = Math.round(Math.random() * 10);
    delta = Math.round(Math.random() * 1) ? delta : -delta;

    symbolsSubscribed[symbol][field] =
      Math.round((value + delta) * 1000) / 1000;

    // const uint32 = new Uint32Array(3);
    // uint32[0] = symbolIndex;
    // uint32[1] = fieldIndex;
    // uint32[2] = symbolsSubscribed[symbol][field];

    // send updates
    // self.postMessage(uint32.buffer, '', [uint32.buffer]);
    // postMessage(uint32.buffer, [uint32.buffer]);
    postMessage({ symbol, field, value: symbolsSubscribed[symbol][field] });
  }, 1000);
};

let started = false;

self.onmessage = () => {
  if (started) {
    return;
  }
  started = true;

  sendUpdates();
};
