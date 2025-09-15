export default function Select({ options, onChange }: { options: Array<{ displayText: string, value: string, defaultValue?: boolean }>, onChange: (e: any) => void }) {
    let defaultOption = options.find((option) => option.defaultValue === true);

    return <select className="appSelect" onChange={onChange} defaultValue={defaultOption ? defaultOption.value : ''}>
        {
            options.map((option) => {
                return <option
                    key={option.value}
                    className="appOption"
                    value={option.value}>
                    {option.displayText}
                </option>
            })
        }
    </select>
}