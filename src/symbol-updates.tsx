import { useSymbolStore } from "./symbol-store";

const Row = ({ symbol }: { symbol: string }) => {
  const symbolData = useSymbolStore((state) => state.symbols[symbol] ?? {});
  return (
    <tr style={{ border: "1px solid #000" }}>
      <td style={{ border: "1px solid #000" }}> {symbolData.sym} </td>
      <td style={{ border: "1px solid #000" }}> {symbolData.lP} </td>
      <td style={{ border: "1px solid #000" }}> {symbolData.aP} </td>
      <td style={{ border: "1px solid #000" }}> {symbolData.aS} </td>
      <td style={{ border: "1px solid #000" }}> {symbolData.bP} </td>
      <td style={{ border: "1px solid #000" }}> {symbolData.bS} </td>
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
