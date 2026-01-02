import ButtonApi from "./ButtonAPi";
import "./index.css";
export default function App() {
  return (
    <div className="p-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-700 sm:w-1/3">
      <h2 className="text-lg text-white text-center">
        Joke Generator Using React and Joke APi
      </h2>
      <ButtonApi />
    </div>
  );
}
