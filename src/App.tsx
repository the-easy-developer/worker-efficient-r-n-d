import { useEffect } from "react";
import "./App.css";

import { worker } from "./worker";

import { SymbolUpdates } from "./symbol-updates";
import { useSymbolStore } from "./symbol-store";

function App() {

  const updateSymbols = useSymbolStore(store => store.updateSymbols);

  useEffect(() => {
    worker.postMessage(
      "just send a message to worker so that we start receiving updates"
    );

    worker.onmessage = (e) => {
      const { symbol, field, value } = e.data;

      updateSymbols({ symbol, [field]: value });
    };
  }, []);

  return <SymbolUpdates />;
}

export default App;
