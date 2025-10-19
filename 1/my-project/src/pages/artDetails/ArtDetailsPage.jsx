import {useParams} from "react-router-dom";
import arts from "../gallery/galleryArray";
import ShorInfo from "../../component/ShorInfo";
import PieceOfText from "../../component/PieceOfText";
import './ArtDetailsPageStyle.css';

const ArtDetails = () => {

    const { id } = useParams();
    const art = arts[parseInt(id)];

    console.log("art =", art);

    return(
        <>
            <div className={"art-details-page"}>
                <h1 className={"text-center text-uppercase main-text mt-1 rounded-1"}>{art.name}</h1>

                <div className={"d-flex flex-row"}>
                    <div className={"short-info-art d-flex flex-column rounded-1"}>
                        <img src = {art.imageURL} width={"450px"} className={"rounded-1"} alt = {art.name + "art"}/>
                        <div className = {"p-3"}>
                            <ShorInfo label = "Назва" value={art.name} />
                            <ShorInfo label = "Дата написання" value={art.releaseYear} />
                            <ShorInfo label = "Країна" value={art.country} />
                            <ShorInfo label = "Місто" value={art.city} />
                            <ShorInfo label = "Місце зберігання" value={art.saving} />
                        </div>
                    </div>

                    <div className={"main-info-biography d-flex flex-column gap-5 flex-grow-1"}>
                        <PieceOfText title={"Вступ"} text={art.description} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default ArtDetails;