import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';

function MainLayout() {
  return (
    <div>
      <Header />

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
