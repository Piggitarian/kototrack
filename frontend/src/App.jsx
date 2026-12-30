import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Review from "./pages/Review";
import Practice from "./pages/Practice";
import Browse from "./pages/Browse";
import Login from "./pages/Login";
const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
         <main className="mx-auto w-full max-w-6xl flex-1 p-6">
           <Routes>
              <Route path="/" element={<Dashboard/>} />
              <Route path="/review" element={<Review/>} />
              <Route path="/practice" element={<Practice/>} />
              <Route path="/browse" element={<Browse/>} />
              <Route path="/login" element={<Login/>} />
           </Routes>
         </main>
      <Footer/>
    </div>
  );
};

export default App;