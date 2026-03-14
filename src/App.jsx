import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Posts from "./Posts";

function App() {

  return (
    <div>

      <h1>Posts</h1>

      <Posts />

      <ToastContainer />

    </div>
  );
}

export default App;