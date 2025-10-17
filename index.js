import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
const AppLayout = () => {
  const [result, setResult] = useState([]);
  const [inputText, setInputText] = useState("");
  const [show, setShow] = useState(false);
  const [capture, setCapture] = useState({});
  const fetchData = async () => {
    if (capture[inputText]) {
      setCapture(capture[inputText]);
      return;
    }
    const data = await fetch(
      `https://dummyjson.com/recipes/search?q=${inputText}`
    );
    const json = await data.json();

    setResult(json?.recipes || []);
    setCapture((pre) => ({ ...pre, [inputText]: json?.recipes }));
  };
  useEffect(() => {
    if (!inputText.trim()) return;
    const timer = setTimeout(() => {
      fetchData();
    }, 300);

    return () => clearTimeout(timer);
  }, [inputText]);
  return (
    <div className=" text-center m-auto mt-2 ">
      <h1 className="font-bold mb-2">AutoComplete Search Bar</h1>
      <input
        className="border border-black w-96"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onFocus={() => setShow(true)}
        onBlur={() => setShow(false)}
      />
      {show && (
        <div className="w-96 m-auto text-left border border-black px-1">
          {result.map((r) => (
            <span key={r.id} className="block">
              {r.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<AppLayout />);
