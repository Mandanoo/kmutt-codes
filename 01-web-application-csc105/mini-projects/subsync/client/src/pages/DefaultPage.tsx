import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import ZubiAnimation from "../components/ZubiAnimation";

function DefaultPage() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col box-border">

      {/* Top-right buttons — desktop only */}
      <div className="hidden justify-end gap-3 px-6 pt-5 md:flex animate-fadeUpFast">
        <Button variant="teal" onClick={() => navigate("/signup")}>
          Sign Up
        </Button>
        <Button variant="default" onClick={() => navigate("/login")}>
          Login
        </Button>
      </div>

      {/* Main centered content */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 pb-12 pt-6 animate-fadeUp">

        {/* Robot (NO BOX) */}
        <div className="mb-6">
          <ZubiAnimation floating />
        </div>

        {/* Title */}
        <h1
          className="mb-2 text-center tracking-wide text-white leading-tight"
          style={{
            fontFamily: "'Jersey 25', sans-serif",
            fontSize: "clamp(1.6rem, 4vw, 3rem)",
          }}
        >
          Hi, I'm ZUBI. Welcome to SUBSYNC
        </h1>

        {/* Subtitle */}
        <p className="mb-8 text-center text-sm text-white/50 font-mono">
          please{" "}
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer underline text-white/85 hover:text-white"
          >
            login
          </span>{" "}
          to continue
        </p>

        {/* Mobile buttons (FIXED PROPERLY) */}
        <div className="flex w-full flex-col gap-3 px-6 md:hidden">
          <Button
            variant="teal"
            onClick={() => navigate("/signup")}
            className="w-full py-3 text-base"
          >
            Sign Up
          </Button>

          <Button
            variant="default"
            onClick={() => navigate("/login")}
            className="w-full py-3 text-base"
          >
            Login
          </Button>
        </div>

      </div>
    </div>
  );
}

export default DefaultPage;