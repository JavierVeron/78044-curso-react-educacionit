const BaseLayout = ({children, className}) => {
    return (
        <div className={className}>
            {children}
        </div>
    )
}

export default BaseLayout
