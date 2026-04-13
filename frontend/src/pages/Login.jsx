import api from "../services/api.js";

export function Login() {

    const data = {
        email: "test1@gmail.com",
        password: "test1@123"
    }

    const loginCall = async () => {

        const response = await api.post("/api/v1/users/login", data);
        console.log(response.data);
    }
    loginCall();

    return (
        <>
            <h1>Login</h1>
            <form>
                <input type="email" />
                <input type="text" />
            </form>
            <button type="submit">Submit</button>
        </>
    )

}