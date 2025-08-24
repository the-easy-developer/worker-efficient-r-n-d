import { memo } from "react";
import { useSymbolStore } from "./symbol-store";

const ValueCell = memo(
  ({ value, blink }: { value: number | undefined; blink: string | undefined }) => {
    return (
      <td style={{ border: "1px solid #000" }} className={blink}>
        {value}
      </td>
    );
  }
);

const Row = ({ symbol }: { symbol: string }) => {
  const symbolData = useSymbolStore((state) => state.symbols[symbol]) ?? {};
  const blinks = useSymbolStore((state) => state.blinkUpdates[symbol]) ?? {};

  return (
    <tr style={{ border: "1px solid #000" }}>
      <td style={{ border: "1px solid #000" }}> {symbolData.sym} </td>
      <ValueCell value={symbolData.lP} blink={blinks.lP} />
      <ValueCell value={symbolData.aP} blink={blinks.aP} />
      <ValueCell value={symbolData.aS} blink={blinks.aS} />
      <ValueCell value={symbolData.bP} blink={blinks.bP} />
      <ValueCell value={symbolData.bS} blink={blinks.bS} />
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
