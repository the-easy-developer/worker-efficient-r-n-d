import { create } from "zustand";

type Symbol = {
  lastPrice: number;
  askPrice: number;
  askSize: number;
  bidPrice: number;
  bidSize: number;
  symbol: string;
};

type SymbolsStoreType = {
  symbols: Record<string, Partial<Symbol>>;
  blinkUpdates: Record<
    string,
    Partial<Record<keyof Omit<Symbol, "symbol">, string>>
  >;
  updateSymbols: (u: {
    dataUpdates: Partial<Symbol> & { symbol: string };
    blinkUpdates: Partial<Record<keyof Omit<Symbol, "symbol">, string>>;
  }) => void;
};

export const useSymbolStore = create<SymbolsStoreType>((set) => ({
  symbols: {
    SPY: { lastPrice: 654.12, symbol: "SPY" },
    AAPL: { askPrice: 6.12, askSize: 2, symbol: "AAPL" },
  },
  blinkUpdates: {},
  updateSymbols: (symbolUpdates) =>
    set((state) => {
      const { dataUpdates, blinkUpdates } = symbolUpdates;
      const { symbol } = dataUpdates;
      const newSymbols = { ...state.symbols };
      if (!(symbol in newSymbols)) {
        newSymbols[symbol] = {};
      }
      newSymbols[symbol] = {
        ...newSymbols[symbol],
        ...dataUpdates,
      };
      const newBlinkUpdates = { ...state.blinkUpdates };

      if (!(symbol in blinkUpdates)) {
        newBlinkUpdates[symbol] = {};
      }

      newBlinkUpdates[symbol] = {
        ...newBlinkUpdates[symbol],
        ...blinkUpdates,
      };

      return { ...state, symbols: newSymbols, blinkUpdates: newBlinkUpdates };
    }),
}));
