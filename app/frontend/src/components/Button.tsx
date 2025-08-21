export default function Button({ text, onClick }: { text: string, onClick: () => void }) {
    return <button className="appButton" onClick={onClick}>{text}</button>
}