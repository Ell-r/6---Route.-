const Art = ({
                imageURL,
                name,
                releaseYear
             }) =>{
    return (
        <div className={"art rounded-3 position-relative m-5"}>
            <img src = {imageURL} className={"rounded-3"} alt = "Art image" width={"300px"} height={"400px"} />

            <div className = {"art-text"}>
                <h4>{name}</h4>
                <p>{releaseYear}</p>
            </div>
        </div>
    );
}

export default Art;