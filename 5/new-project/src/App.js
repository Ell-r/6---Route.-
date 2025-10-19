import * as Yup from 'yup';
import {useFormik} from 'formik';
import './App.css';
import RegisterInput from "./component/RegisterInput";
import RegisterRadio from "./component/RegisterRadio";

const validationSchema = Yup.object().shape({
    nickname: Yup.string().required("Поле є обов'язковим"),
    email: Yup.string().email("Введіть електронну адресу").required("Поле є обов'язковим"),
    gender: Yup.string().required("Поле є обов'язковим"),
    yearsOld: Yup.number().positive("Вік має бути більше 0").integer("Введіть ціле число").required("Поле є обов'язковим")
});

const App = () => {


    const initValues = {
        nickname: "",
        email: "",
        gender: "",
        yearsOld: "",
    }

    const handleFormikSubmit = async (values) => {
        console.log(values);
    }

    const formik = useFormik({
        initialValues: initValues,
        validationSchema: validationSchema,
        onSubmit: handleFormikSubmit
    });

    const {values, handleSubmit, errors, touched, handleChange} = formik;


  return (
    <>
        <h1 className={"text-center"}>Register</h1>
        <div className="d-flex flex-column align-items-center">
            <form className={"d-flex flex-column main-form mt-5"} onSubmit={handleSubmit} noValidate>
                <RegisterInput placeholder = {"Nick"} label={"Нікнейм"} type={"text"} name={"nickname"} value={values.nickname} onChange={handleChange} error={errors.nickname} touched={touched.nickname} />
                <RegisterInput placeholder = {"email@gmail.com"} label={"Електронна пошта"} type={"email"} name={"email"} value={values.email} onChange={handleChange} error={errors.email} touched={touched.email} />
                <RegisterInput placeholder = {"25"} label={"Вік"} type={"text"} name={"yearsOld"} value={values.yearsOld} onChange={handleChange} error={errors.yearsOld} touched={touched.yearsOld} />
                <RegisterRadio name={"gender"} label = {"Стать"} values={["Жіноча", "Чоловіча"]} value = {values.gender} error={errors.gender} touched={touched.gender} onChange={handleChange}/>

                <button className={"btn btn-light border border-gray mt-5 w-50 "} type = "submit">Зареєструватися</button>

            </form>

        </div>
    </>
  );
}

export default App;
