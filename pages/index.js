import { useState } from "react"

function Home() {
  const [count, setCount] = useState(0)
  return (
    <div>
      Home
      <h1>Hello World</h1>
      <p>This is a simple web app to search for articles on Tabnews</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <p>Count: {count}</p>
    </div>
  )
}
export default Home
