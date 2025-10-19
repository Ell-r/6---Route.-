const ShortInformation = ({
                              PIB,
                              job,
                              location,
                              onChange
                          }) =>{
    return(
        <>
            <input onChange={(event) => onChange("PIB", event.target.value)} type = "text" className="mt-5 input-control upper-control w-100 fw-semibold fs-1" value = {PIB}/>
            <input onChange={(event) => onChange("job", event.target.value)} className={"input-control upper-control w-100 fw-semibold fs-3"} type = "text" value = {job}/>
            <div className="d-flex flex-row mt-5">
                <i className="fa-solid fa-location-dot me-2 mt-3"></i>
                <p className={"mt-3"}>From</p>
                <input onChange={(event) => onChange("location", event.target.value)} className={"input-control upper-control w-100"} type = "text" value = {location}/>
            </div>
        </>
    );
}

export default ShortInformation;