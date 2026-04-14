import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import HomePage from "./pages/HomePage";

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return loaded
    ? <HomePage />
    : <LoadingScreen onDone={() => setLoaded(true)} />;
}
