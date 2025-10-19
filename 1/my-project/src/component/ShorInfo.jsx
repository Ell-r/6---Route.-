import "../pages/biography/ShortInfoStyle.css";

const ShortInfo = ({
                        label,
                        value
                   }) => {
    return(
        <div className = {"d-flex flex-row gap-5"}>
            <h5 className={"w-25"}>{label}</h5>
            <p className={"w-50"}>{value}</p>
        </div>
    );
}

export default ShortInfo;

