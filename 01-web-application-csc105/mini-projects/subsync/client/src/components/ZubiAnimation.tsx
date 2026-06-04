import { useEffect, useState } from "react";
import zubi1 from "../images/zubi1.svg";
import zubi2 from "../images/zubi2.svg";
import zubi3 from "../images/zubi3.svg";
import zubi4 from "../images/zubi4.svg";
import zubi5 from "../images/zubi5.svg";

const FRAMES = [zubi1, zubi2, zubi3, zubi4, zubi5];

type ZubiAnimationProps = {
  floating?: boolean;
};

function ZubiAnimation({ floating = false }: ZubiAnimationProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % FRAMES.length);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div
        className={`flex h-[220px] w-[190px] flex-shrink-0 items-center justify-center overflow-hidden sm:h-[280px] sm:w-[240px] lg:h-[320px] lg:w-[280px] ${
          floating ? "animate-float" : ""
        }`}
      >
        <img
          src={FRAMES[frame]}
          alt="Zubi"
          className="h-full w-full object-contain object-bottom"
        />
      </div>

      {floating ? <div className="zubi-ground-shadow" aria-hidden="true" /> : null}
    </div>
  );
}

export default ZubiAnimation;
