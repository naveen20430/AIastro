import React from 'react';
import { Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Horoscope from './pages/Horoscope';
import BirthChart from './pages/BirthChart';
import Compatibility from './pages/Compatibility';
import FineTune from './pages/FineTune';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0c0c1e 0%, #1a1a2e 50%, #16213e 100%);
`;

const MainContent = styled.main`
  padding-top: 80px;
  min-height: calc(100vh - 80px);
`;

function App() {
  return (
    <AppContainer>
      <Navbar />
      <MainContent>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/horoscope" element={<Horoscope />} />
          <Route path="/birth-chart" element={<BirthChart />} />
          <Route path="/compatibility" element={<Compatibility />} />
          <Route path="/fine-tune" element={<FineTune />} />
        </Routes>
      </MainContent>
    </AppContainer>
  );
}

export default App;