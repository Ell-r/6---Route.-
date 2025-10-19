const ContactInformation = ({
                                imageURL,
                                number,
                                email,
                                account,
                                onChange
                            }) => {
    return(
        <>
            <img src={imageURL} width={"300px"} alt="personal photo" className="personal-photo rounded-circle"/>
            <input onChange={(event) => onChange("number", event.target.value)} type = "tel" className="mt-5 input-control upper-control w-100" value = {number}/>
            <input onChange={(event) => onChange("email", event.target.value)} type = "email" className={"input-control upper-control w-100"} value = {email}/>
            <input onChange={(event) => onChange("account", event.target.value)} type = "text" className={"input-control upper-control w-100"} value = {account}/>
        </>
    );
}

export default ContactInformation;