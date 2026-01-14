import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from './pages/HomePage'
import ViewProduct from './pages/ViewProductPage'
import EditProductPage from './pages/EditProductPage'
import CreateProductPage from './pages/CreateProductPage'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/viewproduct/:id" element={<ViewProduct/>} />
          <Route path="/editproductpage/:id" element={<EditProductPage />} />
          <Route path="/createproductpage" element={<CreateProductPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
