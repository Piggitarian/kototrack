import Navbar from "./components/Navbar";
import Footer from "./components/footer";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto max-w-6xl p-6">
        <h1 className="w-full flex-1">KotoTrack</h1>
      </main>
      <Footer/>
    </div>
  );
};

export default App;