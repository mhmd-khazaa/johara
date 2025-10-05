import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";
import AllRoutes from "./routes/AllRoutes";

function App() {
  return (
    <>
      <StrictMode>
        <BrowserRouter>
          <AllRoutes />
        </BrowserRouter>
      </StrictMode>
    </>
  );
}

export default App;
