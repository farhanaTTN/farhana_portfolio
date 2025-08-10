import Home from "./components/Home/home";
import Navbar from "./components/navbar/navbar";

function App() {
  return (
    <div className="bg-[#171232]  h-auto w-full overflow-hidden">
      <Navbar />
      <Home/>
    </div>
  );
}

export default App;
