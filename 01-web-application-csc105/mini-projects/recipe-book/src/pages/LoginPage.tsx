import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

//zod schema define validation rules
const loginSchema = z.object({
    email: z.email("Please enter a valid email"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/recipes";

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormData) => {
        console.log("Login data:", data);

        localStorage.setItem("isAuthenticated", "true");

        navigate(from, { replace: true });
    };

    return (
        <div className="page">
            <h1>Login</h1>

            <form onSubmit={handleSubmit(onSubmit)} className="form">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" {...register("email")} />
                {errors.email && <p className="error-text">{errors.email.message}</p>}

                <label htmlFor="password">Password</label>
                <input id="password" type="password" {...register("password")} />
                {errors.password && <p className="error-text">{errors.password.message}</p>}

                <button className="login-button" type="submit">Login</button>
            </form>

            <p className="helper-text">Don't have an account? Contact admin.</p>
        </div>
    );
}

export default LoginPage;
