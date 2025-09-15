export default function Button({ text, onClick, disabled }: { text: string, onClick: () => void, disabled?: boolean }) {
    return <button className="appButton" onClick={onClick} disabled={disabled ? true : false}>{text}</button>
}