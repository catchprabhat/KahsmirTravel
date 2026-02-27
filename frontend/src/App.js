import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import PackageDetails from "@/pages/PackageDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/package/:packageId" element={<PackageDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
