import Navbar from "./components/Navbar";
import Footer from "./components/footer";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="w-full flex-1">
        <h1 className="text-3xl font-bold">KotoTrack</h1>
      </main>
      <Footer/>
    </div>
  );
};

export default App;