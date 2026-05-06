export const ButtonComp = (
    {name, onClick}
) => {
    return (
        <button className="primary-button" onClick={onClick}>{name}</button>
    )
};
