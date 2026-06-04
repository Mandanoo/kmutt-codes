import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { TextInput } from "../components/Input";
import { loginRequest } from "../lib/api";
import type { AuthUser } from "../lib/api";
import ZubiAnimation from "../components/ZubiAnimation";

type LoginPageProps = {
  onAuthenticated: (user: AuthUser) => void;
};

function LoginPage({ onAuthenticated }: LoginPageProps) {
  const navigate = useNavigate();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleLogin = async () => {
      try {
          setIsSubmitting(true);
          setError("");

          const data = await loginRequest({ email, password });
          onAuthenticated(data.user);
          navigate("/home");
      } catch (err) {
          setError(err instanceof Error ? err.message : "Login failed");
      } finally {
          setIsSubmitting(false);
      }
  };


  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 box-border">
      <div className="flex flex-row items-center justify-center gap-16 w-full max-w-4xl
                      max-[900px]:gap-8 max-[600px]:flex-col max-[600px]:gap-0">


        {/* leftside : chat + Zubi */}
        <div className="flex flex-col items-start flex-shrink-0 gap-5
                        max-[600px]:items-center max-[600px]:w-full">


          {/* chat */}
          <div className="relative p-[3px] rounded-[18px] self-start
                          max-[600px]:self-center max-[600px]:max-w-[280px]
                          max-[900px]:max-w-[200px]"
               style={{ background: "linear-gradient(to right, #2DD4BF, #6366F1)" }}>


            <div className="bg-[#1B2B4B] rounded-[15px] px-[22px] py-[18px] relative">
              <p className="font-['Jersey_25'] text-[1.15rem] text-white leading-[1.65] m-0 tracking-wide
                            max-[900px]:text-[1rem]">
                ZUBI here !!<br />
                Welcome back to<br />
                <strong className="font-['Jersey_25'] text-[1.6rem] tracking-wider">SUBSYNC</strong>
              </p>


              {/* tail chat inner */}
              <div className="absolute z-[4]"
                   style={{
                     bottom: "calc(-11px + 2px)", left: "41px",
                     width: "22px", height: "11px",
                     background: "#1B2B4B",
                     clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                   }} />
            </div>


            {/* tail chat outer */}
            <div className="absolute z-[2]"
                 style={{
                   bottom: "calc(-14px + 2px)", left: "38px",
                   width: "28px", height: "14px",
                   background: "#2DD4BF",
                   clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                 }} />
          </div>


          <ZubiAnimation floating />
        </div>


        {/* rightside : form*/}
        <div className="flex flex-col w-full max-w-[360px]
                        max-[900px]:max-w-[280px] max-[600px]:max-w-full">


          <h1 className="font-['Jersey_25'] text-[2.2rem] text-white mb-7 tracking-wide whitespace-nowrap
                         max-[600px]:text-center max-[600px]:text-[1.7rem] max-[600px]:mb-5">
            Login
          </h1>


          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (isSubmitting) return;
              handleLogin();
            }}
          >
            <div className="flex flex-col gap-4 mb-6">
              <TextInput label="Email Address" value={email} onChange={setEmail} type="email" />
              <TextInput label="Password" value={password} onChange={setPassword} type="password" />
            </div>

              {error ? <p className="text-sm text-[#FFB3B3]">{error}</p> : null}
            <div className="flex justify-center mb-5">
              <div className="w-[60%] min-w-[160px]">
                  <Button
                      type="submit"
                      variant="default"
                      disabled={isSubmitting}
                      style={{ width: "100%" }}
                  >
                      {isSubmitting ? "Logging in..." : "Login"}
                  </Button>
              </div>
            </div>
          </form>


          <p className="font-['JetBrains_Mono'] text-[0.8rem] text-white/60 text-center">
            Don't have an account?
            <a onClick={() => navigate("/signup")}
               className="text-[#6ea8fe] ml-1 cursor-pointer hover:underline">
              Sign Up
            </a>
          </p>
        </div>


      </div>
    </div>
  );
}

export default LoginPage
