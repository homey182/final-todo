import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import TodoContext from "./context/TodoContext.jsx";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <TodoContext>
    <App />
    <ToastContainer
      position="top-right"
      autoClose={500}
      hideProgressBar={true}
    />
  </TodoContext>,
);
