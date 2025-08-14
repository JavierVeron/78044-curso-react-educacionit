/* const Layout = (prop) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col bg-secondary p-3">
                    {prop.children}
                </div>
            </div>
        </div>
    )
} */

const Layout = ({children, colorFuente}) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className={`col bg-secondary p-3 ${colorFuente}`}>
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Layout