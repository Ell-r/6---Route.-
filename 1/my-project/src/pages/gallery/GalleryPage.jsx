import './GalleryPageStyle.css';
import Art from "../../component/Art";
import arts from './galleryArray';
import {Link} from "react-router-dom";

const GalleryPage = () => {
    return (
        <>
            <div className={"gallery-page"}>
                <h1 className={"text-center text-uppercase main-text ms-5 mt-1 rounded-1"}>Gallery</h1>
                <div className={"d-flex flex-row flex-wrap mt-5"}>
                    {arts.map(((art, index) =>(
                        <div key = {index}>
                            <Link to={`/art/${index}`}>
                                <Art imageURL={art.imageURL} name={art.name} releaseYear={art.releaseYear}/>
                            </Link>
                        </div>
                    )))}

                </div>
            </div>
        </>
    );
}

export default GalleryPage;