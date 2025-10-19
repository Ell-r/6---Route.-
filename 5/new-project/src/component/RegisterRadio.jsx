import classNames from "classnames";

const RegisterRadio = ({name, label, values, onChange, value, touched, error}) =>{

    const isError = touched && error;

    return(
        <>
            <div className = {"d-flex flex-row mt-3"}>
                <label className={"mt-2"}>{label}</label>
                {
                    values.map((val) => (
                        <div key={val} className="d-flex align-items-center mt-2 w-25 ms-5">
                            <input
                                className={classNames({
                                    "is-invalid": isError
                                })}
                                type="radio"
                                id={val}
                                name={name}
                                value={val}
                                checked={value === val}
                                onChange={onChange}
                            />
                            <label htmlFor={val} className="ms-2">{val}</label>
                        </div>
                    ))
                }
                {isError && (<div className="invalid-feedback">{error}</div>)}
            </div>
        </>
    );
}

export default RegisterRadio;