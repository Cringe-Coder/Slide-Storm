export default function Input({
    type,
    onChange,
    placeholder,
    value
}: {
    type: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    placeholder?: string,
    value?: string
}) {
    return <input
        className="appInput"
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        value={value}>
    </input>
}