import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col gap-2 items-center justify-center mt-8">
        <h1>Vite + React</h1>
        <div className="flex flex-col items-center gap-2">
          <button
            className="bg-purple-700 py-2 px-3 rounded-lg text-gray-200"
            onClick={() => setCount((count) => count + 1)}
          >
            count is {count}
          </button>
          <p>
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
