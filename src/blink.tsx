import { useEffect, useRef, useState } from "react";

export const Blink = () => {
  const [number, setNumber] = useState(1000);

  const prevNumber = useRef(0);

  const className = useRef("");

  useEffect(() => {
    const intervalId = setInterval(() => {
      const t = className.current;
      prevNumber.current = number;
      const nextNumber = (number + Math.round(Math.random() * 100)) % 1000;

      if (prevNumber.current < nextNumber) {
        className.current = "b-g";
      } else if (prevNumber.current > nextNumber) {
        className.current = "b-r";
      }

      if (t === className.current) {
        className.current = `${className.current}-1`;
      }

      setNumber(nextNumber);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [number]);

  return (
    <div style={{ width: "125px" }}>
      {/* <h1> {number} </h1> */}
      <h1 className={className.current}>
        {" "}
        {number}{" "}
      </h1>
    </div>
  );
};
