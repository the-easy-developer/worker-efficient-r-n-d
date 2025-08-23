import { useEffect } from "react";
import "./App.css";

import { worker } from "./worker";

import { SymbolUpdates } from "./symbol-updates";
import { useSymbolStore } from "./symbol-store";

function App() {
  const updateSymbols = useSymbolStore((store) => store.updateSymbols);
  const updateSymbolIndex = useSymbolStore((store) => store.updateSymbolIndex);

  useEffect(() => {
    worker.postMessage(
      "just send a message to worker so that we start receiving updates"
    );

    worker.onmessage = (e) => {
      const { type, payload } = e.data;

      // console.log('sbk', payload);

      if (type === "ADD_SYMBOL") {
        const symbol = payload.data;
        updateSymbolIndex(symbol);
      } else if (type === "SYMBOL_DATA") {
        // const [symbolIndex, fieldIndex, value] = payload.data;
        // console.log('sbk', symbol, field, value);
        // updateSymbols([symbolIndex, fieldIndex, value]);
      } else {
        //   const z = new Uint32Array(e.data);
        // console.log('sbk', z[0], z[1], z[2]);
        // updateSymbols([z[0], z[1], z[2]]);
        const { symbol, field, value } = e.data;
        updateSymbols({ symbol, field, value });
      }
    };

    // worker.onmessage = (e) => {
    //   const [symbol, field, value] = e.data;
    //   console.log('sbk', symbol, field, value);
    //   updateSymbols({ sym: symbol, [field]: value });
    // };
  }, []);

  return <> <SymbolUpdates /> </>;
}

export default App;
