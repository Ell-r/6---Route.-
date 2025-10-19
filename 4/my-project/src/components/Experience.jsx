const Experience = ({
                        experiencesDate,
                        experiecesName,
                        experiencesDescription,
                        onChange,
                        index
                    }) =>{
    return (
        <div className="mt-2">
            <div className="d-flex flex-row">
                <input className={"input-control w-25 fw-semibold fs-4"} type = "text" value = {experiencesDate} onChange={(event) => onChange("experiencesDate", event.target.value, index)}/>
                <input className={"input-control w-100 fw-semibold fs-4"} type = "text" value = {experiecesName} onChange={(event) => onChange("experiecesName", event.target.value, index)} />
            </div>
            <textarea className={"text-area-control w-100"} value = {experiencesDescription} onChange={(event) => onChange("experiencesDescription", event.target.value, index)}/>
        </div>
    );
}

export default Experience