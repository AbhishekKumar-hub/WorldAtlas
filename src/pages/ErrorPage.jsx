import {useRouteError, NavLink} from "react-router-dom";

export const ErrorPage = () => {
    const error = useRouteError();
    console.log(error);
    return (
        <div>
            <h1>Oops! An error occurred.</h1>
            {error && <p>{error.data} and Status : {error.status} error .!</p>}
            <NavLink to = "/">
                <button>Go Home</button>
            </NavLink>
        </div>
    );
};