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
    <div className="flex justify-center flex-col p-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-700 sm:w-1/3 rounded-md shadow-lg/70 ring">
      <h2 className="text-lg text-white text-center">
        Joke Generator Using React and Joke APi
      </h2>
      <button
        className="text-center bg-gray-400 rounded-md outline-0 m-auto border-2 hover:cursor-pointer py-1 px-3 text-base mt-2 mb-2"
        onClick={HandleClick}
      >
        Click Me!
      </button>
      <h3 className="text-wrap m-auto text-center">{data}</h3>
    </div>
  );
}
