import { Toaster } from "sonner";
import { Footer } from "./layout/Footer";
import { Header } from "./layout/Header";
import { Main } from "./layout/Main";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <Main />
      <Toaster />
      <Footer />
    </div>
  );
}

export default App;