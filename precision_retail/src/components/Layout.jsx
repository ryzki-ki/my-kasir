import { Outlet } from "react-router-dom";
import AppBottomNav from "../components/AppBottomNav.jsx";

export default function Layout() {
  return (
    <>
      <Outlet />
      <AppBottomNav />
    </>
  );
}
