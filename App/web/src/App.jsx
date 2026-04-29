import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import HomePage from '@/pages/HomePage.jsx';
import SurvivalPredictionPage from '@/pages/SurvivalPredictionPage.jsx';
import DiseasePredictionPage from '@/pages/DiseasePredictionPage.jsx';
import { Toaster } from '@/components/ui/toaster';

function App() {
    return (
        <Router>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/survival-prediction" element={<SurvivalPredictionPage />} />
                <Route path="/disease-prediction" element={<DiseasePredictionPage />} />
            </Routes>
            <Toaster />
        </Router>
    );
}

export default App;