import './PieceOfTextStyle.css';

const PieceOfText = ({
                            title,
                            text
                          }) => {
    return(
        <div>
            <hr/>
            <div className={"p-3"}>
                <h2>{title}</h2>
                <p className={"piece-of-info-text"}>{text}</p>
            </div>
        </div>
    );
}

export default PieceOfText;