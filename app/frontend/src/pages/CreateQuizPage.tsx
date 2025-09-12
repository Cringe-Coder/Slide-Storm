import Logo from "../components/Logo";
import Button from "../components/Button";
import Select from "../components/Select";
import { useState } from "react";
import { createLobby } from "../services/createService";

export default function CreateQuizPage() {
    /* TODO: add dynamic default value from db (instead of "1") */
    const [selectedQuiz, setSelectedQuiz] = useState(null)

    return <>
        <p>
            <Logo />
        </p>
        {/* TODO: add dynamic quizzez from db and remove mock quiz data below */}
        <Select
            options={
                [
                    { displayText: "-", value: "" },
                    { displayText: "quiz 1", value: "1" },
                    { displayText: "quiz 2", value: "2" },
                    { displayText: "quiz 3", value: "3" },
                ]
            }
            onChange={(e) => {
                setSelectedQuiz(e.target.value)
            }}
        />
        <p>
            <Button text="Quiz starten"
                disabled={selectedQuiz ? false : true}
                onClick={async () => {
                    await createLobby({quizId: selectedQuiz ? selectedQuiz : 0, hostId: 1})
                }} />
        </p>
    </>
}