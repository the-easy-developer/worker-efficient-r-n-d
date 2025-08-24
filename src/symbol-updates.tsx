import { memo } from "react";
import { useSymbolStore } from "./symbol-store";

const Cell = memo(
  ({ value, blink }: { value?: number; blink?: string }) => {
    return (
      <td style={{ border: "1px solid #000" }} className={blink}>
        {value}
      </td>
    );
  },
  (prevProps, nextProps) => {
    // console.log(prevProps.blink, nextProps.blink, prevProps.value, nextProps.value);
    return (
      prevProps.blink === nextProps.blink && prevProps.value === nextProps.value
    );
  }
);

const Row = ({ symbol }: { symbol: string }) => {
  const symbolData = useSymbolStore((state) => state.symbols[symbol]) ?? {};
  const blinks = useSymbolStore((state) => state.blinkUpdates[symbol]) ?? {};

  return (
    <tr style={{ border: "1px solid #000" }} key={symbolData.symbol}>
      <td style={{ border: "1px solid #000" }}> {symbolData.symbol} </td>

      <Cell value={symbolData.lastPrice} blink={blinks.lastPrice} />
      <Cell value={symbolData.askPrice} blink={blinks.askPrice} />
      <Cell value={symbolData.askSize} blink={blinks.askSize} />
      <Cell value={symbolData.bidPrice} blink={blinks.bidPrice} />
      <Cell value={symbolData.bidSize} blink={blinks.bidSize} />
    </tr>
  );
};

export const SymbolUpdates = () => {
  const symbols = useSymbolStore((state) => state.symbols);

  return (
    <table style={{ width: "640px", border: "1px solid #000" }}>
      <thead>
        <tr style={{ border: "1px solid #000" }}>
          <th style={{ border: "1px solid #000" }}> Name </th>
          <th style={{ border: "1px solid #000" }}> Last Price </th>
          <th style={{ border: "1px solid #000" }}> Ask Price </th>
          <th style={{ border: "1px solid #000" }}> Ask Size </th>
          <th style={{ border: "1px solid #000" }}> Bid Price </th>
          <th style={{ border: "1px solid #000" }}> Bid Size </th>
        </tr>
      </thead>
      <tbody>
        {Object.keys(symbols).map((s) => (
          <Row symbol={s} key={s} />
        ))}
      </tbody>
    </table>
  );
};
