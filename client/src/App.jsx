import { Toaster } from "react-hot-toast";
import ToDoList from "./ToDoList";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <ToDoList />
    </>
  );
}

export default App;
