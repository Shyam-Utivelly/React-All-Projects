import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";
import Home from "./assets/components/Home"
import Content from "./assets/components/Content";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/topic/:id",
    element: <Content />
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;