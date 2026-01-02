import { useEffect, useRef, useState } from "react";

export default function ButtonApi() {
  const [data, setData] = useState();
  const [click, setClick] = useState(0);

  function HandleClick() {
    setClick(() => {
      return click + 1;
    });
  }

  useEffect(() => {
    async function Fetch() {
      const data = await fetch(
        "https://candaan-api.vercel.app/api/text/random"
      );
      const response = await data.json();
      setData(response.data);
    }
    Fetch();
  }, [click]);

  return (
    <div
      className="flex justify-center flex-col
    "
    >
      <button
        className="text-center m-auto border-2 hover:cursor-pointer"
        onClick={HandleClick}
      >
        Click Me!
      </button>
      <h3 className="text-wrap">{data}</h3>
    </div>
  );
}
