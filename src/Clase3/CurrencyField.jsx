const CurrencyField = ({divisa, value, onChange}) => {
    return (
        <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="" value={value} onChange={(e) => {onChange(e.target.value)}} /><span className="input-group-text">{divisa}</span>
        </div>
    )
}

export default CurrencyField