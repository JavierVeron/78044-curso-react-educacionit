import BaseLayout from "./BaseLayout"

const Layout = ({children}) => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <BaseLayout className={"text-white bg-dark"}>
                        {children}
                    </BaseLayout>
                    <p>Otro párrafo</p>
                </div>
            </div>
        </div>
    )
}

export default Layout