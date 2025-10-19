import classNames from "classnames";

const RegisterInput = ({placeholder, label, name, type, value, error, touched, onChange}) =>{

    const isError = touched && error;

    return (
        <>
            <div className = {"d-flex flex-column mt-3"}>
                <label className={"mt-2 w-25"} htmlFor={name}>{label}</label>
                <input
                    className={classNames("form-control w-50", {
                        "is-invalid": isError
                    })}
                    type = {type}
                    name={name}
                    id = {name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}/>
                {isError && (<div className="invalid-feedback">{error}</div>)}
            </div>
        </>
    );
}

export default RegisterInput;