import Box from "./components/Box";
import { useState } from "react";

const App = () => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const [selected, setSelected] = useState(null);

  const handleSelection = (num) => {
    setSelected(number);
  };

  return (
    <>
      <main className="h-screen flex justify-center items-center bg-amber-100">
        <div className="grid grid-cols-3 w-90 bg-gray-100 border-gray-900 ">
          {numbers.map((number) => {
            return <Box key={number} value={number} />;
          })}
        </div>
      </main>
    </>
  );
};

export default App;
