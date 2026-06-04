import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { TextInput } from "../components/Input";
import { signupRequest } from "../lib/api";
import type { AuthUser } from "../lib/api";
import ZubiAnimation from "../components/ZubiAnimation";

const PASSWORD_RULES: { label: string; test: (value: string) => boolean }[] = [
  { label: "At least 8 characters", test: (v) => v.length >= 8 },
  { label: "A lowercase letter", test: (v) => /[a-z]/.test(v) },
  { label: "An uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "A digit", test: (v) => /\d/.test(v) },
  { label: "A special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

type SignupPageProps = {
  onAuthenticated: (user: AuthUser) => void;
};

function SignupPage({ onAuthenticated }: SignupPageProps) {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);


  const handleSignup = async () => {
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");

      const data = await signupRequest({ displayName, email, password });
      onAuthenticated(data.user);
      navigate("/home");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Signup failed");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 box-border">
      <div
        className="flex flex-row items-center justify-center gap-16 w-full max-w-4xl
                      max-[900px]:gap-8 max-[600px]:flex-col max-[600px]:gap-0"
      >
        {/* ── Left: bubble + Zubi ── */}
        <div
          className="flex flex-col items-start flex-shrink-0 gap-5
                        max-[600px]:items-center max-[600px]:w-full"
        >
          {/* Gradient border bubble */}
          <div
            className="relative p-[3px] rounded-[18px] self-start
                          max-[600px]:self-center max-[600px]:max-w-[280px]
                          max-[900px]:max-w-[200px]"
            style={{
              background: "linear-gradient(to right, #2DD4BF, #6366F1)",
            }}
          >
            <div className="bg-[#1B2B4B] rounded-[15px] px-[22px] py-[18px] relative">
              <p
                className="font-['Jersey_25'] text-[1.15rem] text-white leading-[1.65] m-0 tracking-wide
                            max-[900px]:text-[1rem]"
              >
                Hi I'm ZUBI !!
                <br />
                your subscription assistant
                <br />
                Welcome to{" "}
                <strong className="font-['Jersey_25'] text-[1.6rem] tracking-wider">
                  SUBSYNC
                </strong>
              </p>


              {/* tail inner */}
              <div
                className="absolute z-[4]"
                style={{
                  bottom: "calc(-11px + 2px)",
                  left: "41px",
                  width: "22px",
                  height: "11px",
                  background: "#1B2B4B",
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />
            </div>


            {/* tail outer */}
            <div
              className="absolute z-[2]"
              style={{
                bottom: "calc(-14px + 2px)",
                left: "38px",
                width: "28px",
                height: "14px",
                background: "#2DD4BF",
                clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              }}
            />
          </div>


          <ZubiAnimation floating />
        </div>


        {/* ── Right: form ── */}
        <div
          className="flex flex-col w-full max-w-[360px]
                        max-[900px]:max-w-[280px] max-[600px]:max-w-full"
        >
          <h1
            className="font-['Jersey_25'] text-[2.2rem] text-white mb-7 tracking-wide whitespace-nowrap
                         max-[600px]:text-center max-[600px]:text-[1.7rem] max-[600px]:mb-5"
          >
            Create New Account
          </h1>


          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (isSubmitting) return;
              handleSignup();
            }}
          >
            <div className="flex flex-col gap-4 mb-6">
              <TextInput
                label="Username"
                value={displayName}
                onChange={setDisplayName}
                type="text"
              />
              <TextInput
                label="Email Address"
                value={email}
                onChange={setEmail}
                type="email"
              />
              <div
                onFocus={() => setPasswordFocused(true)}
                onBlur={(e) => {
                  if (e.currentTarget.contains(e.relatedTarget as Node)) return;
                  setPasswordFocused(false);
                }}
              >
                <TextInput
                  label="Password"
                  value={password}
                  onChange={setPassword}
                  type="password"
                  showToggle
                />
                {(passwordFocused || password.length > 0) ? (
                  <ul className="mt-2 space-y-1 font-['JetBrains_Mono'] text-[0.7rem]">
                    {PASSWORD_RULES.map((rule) => {
                      const ok = rule.test(password);
                      return (
                        <li
                          key={rule.label}
                          className={ok ? "text-emerald-300" : "text-white/50"}
                        >
                          <span className="mr-1.5">{ok ? "✓" : "○"}</span>
                          {rule.label}
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </div>
              <TextInput
                label="Confirm Password"
                value={confirm}
                onChange={setConfirm}
                type="password"
                showToggle
              />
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
                  {isSubmitting ? "Signing up..." : "Sign Up"}
                </Button>
              </div>
            </div>
          </form>


          <p className="font-['JetBrains_Mono'] text-[0.8rem] text-white/60 text-center">
            Already have an account?
            <a
              onClick={() => navigate("/login")}
              className="text-[#6ea8fe] ml-1 cursor-pointer hover:underline"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage
