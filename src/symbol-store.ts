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
  updateSymbols: (symbolUpdates: Partial<Symbol> & { symbol: string }) => void;
};

export const useSymbolStore = create<SymbolsStoreType>((set) => ({
  symbols: {
    SPY: { lastPrice: 654.12, symbol: 'SPY' },
    AAPL: { askPrice: 6.12, askSize: 2, symbol: 'AAPL' },
  },
  updateSymbols: (symbolUpdates) =>
    set((state) => {
      const { symbol } = symbolUpdates;
      const newSymbols = { ...state.symbols };
      if (!(symbol in newSymbols)) {
        newSymbols[symbol] = {};
      }
      newSymbols[symbol] = {
        ...newSymbols[symbol],
        ...symbolUpdates,
      }
      return { ...state, symbols: newSymbols };
    }),
}));
