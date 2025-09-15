import { useLocation } from "react-router";

export default function WaitingRoomPage() {
    const { state } = useLocation();

    console.log(state)

    return <>
        <p>Code: {state.code}</p>
    </>
}