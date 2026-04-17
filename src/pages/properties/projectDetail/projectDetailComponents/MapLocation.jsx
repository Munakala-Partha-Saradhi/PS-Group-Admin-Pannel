const MapLocation = ({ location, locality }) => {
  return (
    <div className="w-full py-8 mb-8 px-4 space-y-10">
      <h1 className=" mb-5 text-mb font-playfair font-semibold text-primary">
        Location
      </h1>

      <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-lg group cursor-pointer">
        {/* Map Background */}
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200"
          alt="Map background"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          {/* Location name */}
          <h2 className="text-xl font-playfair font-semibold tracking-wide">
            {locality || "Project Location"}
          </h2>

          {/* Open Map button */}
          <a
            href={location}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 px-4 py-2 bg-white text-gray-800 rounded-md text-sm font-gotham font-medium shadow hover:bg-gray-100 transition"
          >
            View on Google Maps →
          </a>
        </div>

        {/* Bottom Info Bar (Google Maps style) */}
        <div className="absolute bottom-0 w-full bg-white/90 backdrop-blur-sm px-4 py-2 flex justify-between items-center text-sm">
          <span className="font-mori font-medium text-gray-700">
            {locality || "Location"}
          </span>

          <a
            href={location}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-gotham font-medium"
          >
            Open Map
          </a>
        </div>
      </div>
    </div>
  );
};

export default MapLocation;
