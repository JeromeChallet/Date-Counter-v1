import { useState } from "react";
import "./App.css";

// step: value by which the count increase
// count: x days from today is ..., works negative way too
// 6 days ago was Tue Jun 15 2027
// 5 days from today is Sat Jun 26 2027

// 1: create the counter
// 2: update the state in the sentence for the counter
// 3: create the date and update it with the state

function Step() {
  return <></>;
}

function Counter() {
  const [count, setCount] = useState(0);

  return <></>;
}

function Sentence(dateCounter) {
  return (
    <p>
      {dateCounter < 0
        ? `${dateCounter} days ago was xxx`
        : `${dateCounter} days from today is xxx`}
    </p>
  );
}

function App({ count }) {
  return (
    <div>
      <Counter />
      <Step />
      <Sentence dateCounter={count} />
    </div>
  );
}

export default App;
