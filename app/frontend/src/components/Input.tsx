export default function Input({ type, placeholder }: { type: string, placeholder?: string }) {
    return <input
        className="appInput"
        type={type}
        placeholder={placeholder}>
    </input>
}