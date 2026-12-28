import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import Navbar from "./components/Navbar";
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-(--c1) text-white selection:bg-(--c2) selection:text-white">
      <Navbar />

      <main className="relative">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collection" element={<CollectionPage />} />
        </Routes>
      </main>

      <ToastContainer />
    </div>
  )
}

export default App;
