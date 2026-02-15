export const InputError = ({error}: {error: string | string[] | undefined}) => {

    if (!error) return null

    if (Array.isArray(error)) {
        return (
            <>
                {error.map((err, index) => (
                    <p key={index} className="text-red-500 text-sm">{err}</p>
                ))}
            </>
        )
    }

    return (
        <p className="text-red-500 text-sm">{error}</p>
    )
}