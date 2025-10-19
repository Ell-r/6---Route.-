const Button = ({onClick, text}) =>{
    return(
        <button onClick={onClick} className={"btn btn-light border border-gray w-25 m-2"}>{text}</button>
    );

}

export default Button;