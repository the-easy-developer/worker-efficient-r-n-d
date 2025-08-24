import { useEffect } from "react";
import "./App.css";

import { worker } from "./worker";

import { SymbolUpdates } from "./symbol-updates";
import { useSymbolStore } from "./symbol-store";

function App() {
  const updateSymbols = useSymbolStore((store) => store.updateSymbols);

  useEffect(() => {
    worker.postMessage(
      "just send a message to worker so that we start receiving updates"
    );

    let t = 0;
    worker.onmessage = (e) => {
      const { dataUpdates, blinkUpdates, d } = e.data;
      // console.log('sbk', dataUpdates, blinkUpdates);
      updateSymbols({ dataUpdates, blinkUpdates });

      t += new Date().getTime() - d;
      console.log("sbk", t);
    };
  }, []);

  // return null;

  return <SymbolUpdates />;
}

export default App;
