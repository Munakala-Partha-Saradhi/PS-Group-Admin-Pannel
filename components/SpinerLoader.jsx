import React from "react";
import { Oval, RotatingLines, TailSpin } from "react-loader-spinner";

/**
 * SpinerLoader
 *
 * variant="dark"  (default) — white colors  — dark/gradient backgrounds ke liye
 * variant="light"           — blue colors   — white/light backgrounds ke liye
 */
export const SpinerLoader = ({ variant = "dark", label = "Loading" }) => {
  const isDark = variant === "dark";

  const ring1 = isDark ? "border-white/10" : "border-blue-100";
  const ring2 = isDark
    ? "border-transparent border-t-white"
    : "border-transparent border-t-bluetheme";
  const ring3 = isDark
    ? "border-transparent border-t-white/40"
    : "border-transparent border-t-blue-300";
  const dot = isDark ? "bg-white/80" : "bg-bluetheme";
  const text = isDark ? "text-white" : "text-gray-700";
  const bounce = isDark ? "bg-white/80" : "bg-bluetheme";

  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-4">
      {/* Rings */}
      <div className="relative w-16 h-16">
        <div className={`absolute inset-0 rounded-full border-4 ${ring1}`} />
        <div
          className={`absolute inset-0 rounded-full border-4 ${ring2} animate-spin`}
        />
        <div
          className={`absolute inset-2 rounded-full border-4 ${ring3} animate-spin [animation-duration:0.6s] [animation-direction:reverse]`}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`w-2 h-2 rounded-full ${dot}`} />
        </div>
      </div>

      {/* Text + bounce dots */}
      <div className="flex flex-col items-center gap-1">
        <p className={`text-sm font-semibold tracking-wide ${text}`}>{label}</p>
        <div className="flex gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${bounce} animate-bounce [animation-delay:0s]`}
          />
          <span
            className={`w-1.5 h-1.5 rounded-full ${bounce} animate-bounce [animation-delay:0.15s]`}
          />
          <span
            className={`w-1.5 h-1.5 rounded-full ${bounce} animate-bounce [animation-delay:0.3s]`}
          />
        </div>
      </div>
    </div>
  );
};

export const CircularSpiner = ({ w = 24, h = 24, c = "#22498f", sw = 2.5 }) => {
  return (
    <div
      style={{
        width: `${w}px`,
        height: `${h}px`,
        borderWidth: `${sw}px`,
        borderColor: `${c}20`,
        borderTopColor: c,
      }}
      className="rounded-full animate-spin border-solid"
    />
  );
};

export const OvalSpiner = ({
  h = 24,
  w = 24,
  c = "#22498f",
  sc = "#22498f",
  sw = 2.5,
}) => {
  return (
    <div className="relative" style={{ width: `${w}px`, height: `${h}px` }}>
      <div
        style={{
          width: `${w}px`,
          height: `${h}px`,
          borderWidth: `${sw}px`,
          borderColor: `${sc}30`,
          borderTopColor: c,
        }}
        className="rounded-full animate-spin border-solid absolute inset-0"
      />
    </div>
  );
};

// export const CircularSpiner = ({ w, h, c = "#22498f", sw = 2.5 }) => {
//   return <TailSpin height={h} width={w} color={c} strokeWidth={sw} />;
// };

// export const OvalSpiner = ({
//   h,
//   w,
//   c = "#22498f",
//   sc = "#22498f",
//   sw = 2.5,
// }) => {
//   return (
//     <Oval height={h} width={w} strokeWidth={sw} color={c} secondaryColor={sc} />
//   );
// };
