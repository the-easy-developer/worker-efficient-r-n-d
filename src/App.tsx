import { useEffect } from "react";
import "./App.css";

import { worker } from "./worker";

import { SymbolUpdates } from "./symbol-updates";
import { useSymbolStore } from "./symbol-store";

function App() {
  const updateSymbols = useSymbolStore((store) => store.updateSymbols);

  let t = 0;

  useEffect(() => {
    worker.postMessage(
      "just send a message to worker so that we start receiving updates"
    );

    worker.onmessage = (e) => {
      const { du, bu, d } = e.data;
      updateSymbols({ du, bu });

      t += new Date().getTime() - d;

      console.log('sbk', t);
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
