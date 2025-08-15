import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import TopButtons from "./components/TopButtons";
import CategorySlider from "./components/CategorySlider";
import OfferList from "./components/Offers/OfferList";
import PageNum from "./components/Offers/PageNum";
import SearchForm from "./components/SearchForm";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import AuthRoute from "./components/AuthRoute";

function MainLayout() {
  return (
    <div>
      <Header />
      <div className="flex items-start gap-[20px] px-[20px] pt-[40px] pb-[20px]">
        <Sidebar />
        <div className="flex flex-col gap-[20px] flex-1">
          <TopButtons />
          <CategorySlider />
          <OfferList />
          <PageNum />
        </div>
      </div>
      <SearchForm />
      <Footer />  
    </div>
  );
}

export default function App() {
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <AuthRoute>
              <MainLayout />
            </AuthRoute>
          }
        />

        <Route
          path="/login"
          element={
            isAuthenticated ? <Navigate to="/" replace /> : <Login />
          }
        />
      </Routes>
    </Router>
  );
}
