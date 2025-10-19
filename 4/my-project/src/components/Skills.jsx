const Skills = ({
                    skillsName,
                    skillsDescription,
                    onChange,
                    index

                }) =>{
    return (
        <>
            <input className={"input-control fw-semibold fs-3"} value = {skillsName} onChange={(event) => onChange("skillsName", event.target.value, index)}/>
            <textarea className={"text-area-control w-100"} value = {skillsDescription} onChange={(event) => onChange("skillsDescription", event.target.value, index)}/>
        </>
    );
}

export default Skills;