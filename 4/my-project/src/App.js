import './App.css';
import Skills from "./components/Skills";
import ShortInformation from "./components/ShortInformation";
import ContactInformation from "./components/ContactInformation";
import Experience from "./components/Experience";
import {useState} from "react";
import Button from "./components/button";


function App() {

    const [savedParams, setSavedParams] = useState({
        number: "+380969393301",
        email: "vegu@gmail.com",
        account: "accountName",
        PIB: "Veronika Hurman",
        job: "Student",
        location: "Ukraine, Lutsk",

        skillsName: [
            "Knowledge in languages",
            "Cultural knowledge",
            "Programming knowledge"
        ],
        skillsDescription: [
            "Ukrainian - Native, English - B1, Deutch - A1",
            "None",
            "Programming knowledge"
        ],

        experiencesDate:[
            "2015-NOW"
        ],
        experiecesName:[
            "Study"
        ],
        experiencesDescription:[
            "Study in process"
        ]

    });
    const [presentParams, setPresentParams] = useState(savedParams);

    const onClickHandleSave = () => {
        setSavedParams(presentParams);
    }

    const onClickHandleReset = () => {
        setPresentParams(savedParams);
    }

    const onChangeHadle = (field, value) => {
        setPresentParams({
            ...presentParams,
            [field]: value
        });
    }

    const onChangeHandleIndex = (field, value, index) => {
        setPresentParams(() =>{
            const updatedArray = [...presentParams[field]];
            updatedArray[index] = value;
            return{
                ...presentParams,
                [field]: updatedArray
            }

        });
    }
    
    return (
        <>
            <div className="d-flex flex-column main-window">
                <div className="upper-window d-flex flex-row">

                    <div className="d-flex flex-column text-center align-content-center p-5 w-50">
                        <ContactInformation onChange = {onChangeHadle} imageURL = "/" number = {presentParams.number} email = {presentParams.email} account = {presentParams.account} />
                    </div>

                    <div className="d-flex flex-column text-start align-content-center p-5 ms-5 w-100">
                        <ShortInformation onChange = {onChangeHadle} PIB = {presentParams.PIB} job={presentParams.job} location={presentParams.location} />
                    </div>

                </div>
                <div className="right-window d-flex flex-row">
                    <div className="skills d-flex flex-column text-start align-content-center p-3 w-50 me-5">
                        <h2 className={"mb-3"}>Skills</h2>

                        {presentParams.skillsName.map((name, index) => (
                            <div className="mt-2" key={index}>
                                <Skills skillsName={name} skillsDescription={presentParams.skillsDescription[index]} onChange = {onChangeHandleIndex} index = {index}/>
                            </div>
                        ))};

                    </div>

                    <div className="d-flex flex-column text-start align-content-center p-3 ms-5 w-100">
                        <h2>Experience</h2>

                        {presentParams.experiecesName.map((name, index) => (
                            <Experience experiecesName={name} experiencesDate = {presentParams.experiencesDate[index]} experiencesDescription={presentParams.experiencesDescription[index]} onChange = {onChangeHandleIndex} index = {index}/>
                        ))}

                    </div>

                </div>

                <div className="d-flex flex-row justify-content-center mb-3">

                    <Button text={"Save"} onClick = {onClickHandleSave}/>
                    <Button text={"Reset"} onClick = {onClickHandleReset}/>

                </div>
            </div>
        </>
    );
}

export default App;
