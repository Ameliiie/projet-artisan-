import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Artisans from './pages/Artisans';
import ArtisanDetail from './pages/ArtisanDetail';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/artisans" element={<Artisans />} />
                <Route path="/artisans/:id" element={<ArtisanDetail />} />
                <Route path="/connexion" element={<Login />} />
                <Route path="/inscription" element={<Register />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;