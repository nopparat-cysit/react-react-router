import "./App.css";
import HomePage from "./pages/HomePage";
import EditProductForm from "./components/EditProductForm";
import CreateProductPage from "./components/CreateProductForm";
import ViewProductPage from "./pages/ViewProductPage";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";

function App() {
  const params = useParams();
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ViewProductPage />} />
          <Route path="/product/create" element={<CreateProductPage />} />
          <Route path="/product/edit/:id" element={<EditProductForm />} />
        </Routes>
      </BrowserRouter>
  );
}

export default App;
