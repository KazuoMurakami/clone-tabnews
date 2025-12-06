import { useState } from "react";

function Home() {
  const [count , setCount] = useState(0);
  return <div>Home

    <button onClick={() => setCount(count + 1)}>Increment</button>
    <p>Count: {count}</p>
  </div>;
}

export default Home;