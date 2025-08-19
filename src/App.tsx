import { RouterProvider } from "@tanstack/react-router";
import { createRouter } from "@/router";
import "./index.css";

function App() {
  const router = createRouter();
  return <RouterProvider router={router} />;
}

export default App;
