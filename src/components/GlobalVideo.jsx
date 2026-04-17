// const GlobalVideo = () => {
//   return (
//     <div
//       className={`fixed inset-0 transition-opacity duration-500
//       -z-50`}
//     >
//       {/* Static Thumbnail (instant paint) */}
//       <div
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: "url('https://i.vimeocdn.com/video/xxxxxxxxx.jpg')",
//         }}
//       />

//       {/* Vimeo Iframe — Mounted Immediately */}
//       <div
//         className={`absolute top-1/2 left-1/2 w-[150vw] h-[150vh]
//         -translate-x-1/2 -translate-y-1/2 overflow-hidden
//         transition-opacity duration-1000
//         opacity-100`}
//       >
//         <iframe
//           src="https://player.vimeo.com/video/1161344478?background=1&autoplay=1&muted=1&loop=1&playsinline=1"
//           frameBorder="0"
//           allow="autoplay; fullscreen"
//           allowFullScreen
//           title="Global Background Video"
//           className="absolute top-1/2 left-1/2 w-auto h-auto min-w-full min-h-full -translate-x-1/2 -translate-y-1/2"
//         />
//       </div>

//       <div className="absolute inset-0 bg-black/30" />
//     </div>
//   );
// };

// export default GlobalVideo;

const GlobalVideo = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden">
      {/* Video Container */}
      <div className="absolute inset-0">
        <iframe
          src="https://player.vimeo.com/video/1161344478?background=1&autoplay=1&muted=1&loop=1&playsinline=1"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
          title="Global Background Video"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: "calc(100vw + 200px)",
            height: "calc(100vh + 200px)",
            minWidth: "100%",
            minHeight: "100%",
            aspectRatio: "16/9",
            // Ensure it covers on all screen sizes
            ...(window.innerWidth / window.innerHeight < 16 / 9
              ? { width: "auto", height: "calc(100vh + 200px)" }
              : { width: "calc(100vw + 200px)", height: "auto" }),
          }}
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
};

export default GlobalVideo;
