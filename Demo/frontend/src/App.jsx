import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Live from "./pages/Live";
import BottomTabs from "./components/BottomTabs";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/live/:id" element={<Live />} />
      </Routes>

      {/* التابات تحت مثل تيك توك */}
      <BottomTabs />
    </>
  );
}
