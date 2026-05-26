import { Navigate, Route, Routes } from 'react-router-dom';

import { Header } from '@/components';
import GaragePage from '@/pages/GaragePage';
import WinnersPage from '@/pages/WinnersPage';

import '@/App.css';

function App() {
  return (
    <div className="container">
      <Header />

      <Routes>
        <Route path="/" element={<Navigate to="/garage" replace />} />
        <Route path="/garage" element={<GaragePage />} />
        <Route path="/winners" element={<WinnersPage />} />
      </Routes>
    </div>
  );
}

export default App;
