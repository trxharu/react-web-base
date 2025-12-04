import { BrowserRouter, Routes, Route } from "react-router";
import { Index } from "./routes/Index";
import { NotFound } from "./routes/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Index />} />
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
