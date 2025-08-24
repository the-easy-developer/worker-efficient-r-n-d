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
  blinkUpdates: Record<
    string,
    Partial<Record<keyof Omit<Symbol, "symbol">, string>>
  >;
  updateSymbols: (u: {
    du: Partial<Symbol> & { sym: string };
    bu: Partial<Record<keyof Omit<Symbol, "symbol">, string>>;
  }) => void;
};

const fields: (keyof Omit<Symbol, "sym">)[] = ["lP", "aP", "aS", "bP", "bS"];

export const useSymbolStore = create<SymbolsStoreType>((set) => ({
  symbols: {},
  blinkUpdates: {},
  updateSymbols: (symbolUpdates) =>
    set((state) => {
      const { du, bu } = symbolUpdates;
      const { sym: symbol } = du;
      const newSymbols = { ...state.symbols };
      if (!(symbol in newSymbols)) {
        newSymbols[symbol] = {};
      }
      newSymbols[symbol] = {
        ...newSymbols[symbol],
        ...du,
      };
      const newBlinkUpdates = { ...state.blinkUpdates };

      if (!(symbol in newBlinkUpdates)) {
        newBlinkUpdates[symbol] = {};
      }

      newBlinkUpdates[symbol] = {
        ...newBlinkUpdates[symbol],
        ...bu,
      };

      return { ...state, symbols: newSymbols, blinkUpdates: newBlinkUpdates };
    }),
}));
