import { useState } from "react";
import "./index.css";

export default function Button() {
  const [number, setNumber] = useState(0);
  const [isTextActive, setIsTextActive] = useState(false);

  function Increase() {
    setNumber(number + 1);
    if (number > 10) {
      setIsTextActive(() => {
        return true;
      });
    } else {
      setIsTextActive(false);
    }
  }

  function Decrease() {
    if (number > 0) {
      setNumber(number - 1);
    } else {
      setNumber(0);
    }

    if (number > 10) {
      setIsTextActive(() => {
        return true;
      });
    } else {
      setIsTextActive(false);
    }
  }

  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-4 text-3xl hover:cursor-pointer">
      <button
        className="order-1 border px-4 pb-1.5 hover:cursor-pointer"
        onClick={Increase}
      >
        +
      </button>
      <h1
        id="text"
        className={`order-2 ${isTextActive ? "text-red-500" : "text-black"}`}
      >
        {number}
      </h1>
      <button
        className=" border order-3 px-5 pb-1.5 hover:cursor-pointer"
        onClick={Decrease}
      >
        -
      </button>
    </div>
  );
}
