import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl p-6">
        <h1 className="text-3xl font-bold">KotoTrack</h1>
      </main>
    </div>
  );
};

export default App;