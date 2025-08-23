import { create } from "zustand";

type Symbol = {
  lP: number;
  aP: number;
  aS: number;
  bP: number;
  bS: number;
  sym: string;
};

type SymbolsStoreType = {
  symbols: Record<string, Partial<Symbol>>;
  symbolIndex: string[];
  updateSymbols: (updates: { symbol: string, field: keyof Symbol, value: number | string }) => void;
  updateSymbolIndex: (symbol: string) => void;
};

const fields: (keyof Omit<Symbol, "sym">)[] = ["lP", "aP", "aS", "bP", "bS"];

export const useSymbolStore = create<SymbolsStoreType>((set) => ({
  symbols: {},
  symbolIndex: [],
  updateSymbolIndex: (symbol: string) =>
    set((state) => {
      const newSymbolIndex = state.symbolIndex.concat();

      newSymbolIndex.push(symbol);

      return { ...state, symbolIndex: newSymbolIndex };
    }),
  updateSymbols: (symbolUpdates) =>
    set((state) => {
      // const [symbolIndex, fieldIndex, value] = symbolUpdates;
      const { symbol, field, value } = symbolUpdates;
    //   const symbol = state.symbolIndex[symbolIndex];
    //   const field = fields[fieldIndex];
      const newSymbols = { ...state.symbols };
      if (!(symbol in newSymbols)) {
        newSymbols[symbol] = {};
      }
      newSymbols[symbol] = {
        ...newSymbols[symbol],
        [field]: value,
        sym: symbol,
      };
      return { ...state, symbols: newSymbols };
    }),
}));
