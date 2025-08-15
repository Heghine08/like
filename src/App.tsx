import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar'
import TopButtons from './components/TopButtons';
import CategorySlider from './components/CategorySlider';
import OfferList from './components/Offers/OfferList';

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
          </div>
        </div>
    </div>
  );
}

export default function App() {

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
              <MainLayout />
          }
        />

        <Route
          path="/login"
 
        />
      </Routes>
    </Router>
  );
}
