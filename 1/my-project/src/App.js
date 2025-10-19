
import './App.css';
import {Route, Routes} from 'react-router-dom';
import BiographyPage from './pages/biography/BiographyPage';
import MostPopularArtPage from './pages/mostPopularArt/MostPopularArtPage';
import GalleryPage from './pages/gallery/GalleryPage';
import HomePage from "./pages/home/HomePage";
import ArtDetails from "./pages/artDetails/ArtDetailsPage";

function App() {
  return (
    <>
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/biography" element={<BiographyPage/>}/>
            <Route path="/mostPopularArt" element={<MostPopularArtPage/>}/>
            <Route path="/gallery" element={<GalleryPage/>}/>
            <Route path="/art/:id" element={<ArtDetails/>}/>
        </Routes>

    </>
  );
}

export default App;
