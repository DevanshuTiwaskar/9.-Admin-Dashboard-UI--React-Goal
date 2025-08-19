import Sidebar from "./components/SideBar";
import Header from './components/Header'
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <Dashboard />
      </div>
    </div>
  );
}
