import {Link} from "react-router-dom";

const HomePage = () => {
    return (
        <>
            <h1 className={"text-center text-uppercase main-text"}>Leonardo Da Vinci</h1>
            <div className="layout-page d-flex flex-row">

                <div>
                    <img src = "/leonardo-da-vinci.jpeg" width="900" alt = "Leonardo Da Vinci image"/>
                </div>

                <div className="d-flex flex-column link-component">

                    <nav className="d-flex flex-column">
                        <Link to = "/biography">Біографія</Link>
                        <Link to = "/mostPopularArt">Найпопулярніша картина</Link>
                        <Link to = "/gallery">Зібрання усіх картин</Link>
                    </nav>
                </div>
            </div>
        </>
    );
}

export default HomePage;