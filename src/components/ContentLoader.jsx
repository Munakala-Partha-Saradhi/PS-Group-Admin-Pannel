// import clsx from "clsx";

// const ContentLoader = ({
//   variant = "block", // block | text | circle | card
//   count = 1,
//   className,
// }) => {
//   const variants = {
//     block: "h-10 w-full rounded-md",
//     text: "h-4 w-full rounded",
//     circle: "h-10 w-10 rounded-full",
//     card: "h-64 w-full rounded-xl",
//   };

//   return (
//     <div className={clsx("space-y-3", className)}>
//       {Array.from({ length: count }).map((_, i) => (
//         <div
//           key={i}
//           className={clsx(
//             "relative overflow-hidden bg-white/10 animate-pulse",
//             variants[variant]
//           )}
//         >
//           <span className="absolute inset-0 shimmer" />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ContentLoader;

import clsx from "clsx";

const ContentLoader = ({
  variant = "block", // block | text | circle | card
  count = 1,
  className, // wrapper class
  variantClassName = "", // new prop: per-variant custom classes
}) => {
  // Default variant classes
  const defaultVariants = {
    block: "h-10 w-full rounded-md",
    text: "h-4 w-full rounded",
    circle: "h-10 w-10 rounded-full",
    card: "h-64 w-full rounded-xl",
  };

  return (
    <div className={clsx("space-y-3", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={clsx(
            "relative overflow-hidden bg-white/10 animate-pulse",
            defaultVariants[variant], // default variant classes
            variantClassName // override classes from props
          )}
        >
          <span className="absolute inset-0 shimmer" />
        </div>
      ))}
    </div>
  );
};

export default ContentLoader;
