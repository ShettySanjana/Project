import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import './Layout.css';

export default function Layout() {
  return (
    <div className="layout min-h-screen bg-netflix-black">
      <Navbar />
      <main className="layout-main pt-14">
        <Outlet />
      </main>
    </div>
  );
}
