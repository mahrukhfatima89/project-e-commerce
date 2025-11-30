export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-700 via-purple-500 to-green-600 text-white py-14 shadow-inner">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-3 drop-shadow-lg">
          Stay Connected With Us
        </h2>
        {/* Description */}
        <p className="max-w-xl mx-auto text-white/80 text-lg">
          Fresh flowers, beautiful moments — delivered to your doorstep.
        </p>
        {/* Social Icons */}
        <div className="flex justify-center gap-6 mt-6">
          <div className="bg-white/20 p-3 rounded-full hover:bg-white/40 transition-all cursor-pointer">🌸</div>
          <div className="bg-white/20 p-3 rounded-full hover:bg-white/40 transition-all cursor-pointer">💐</div>
          <div className="bg-white/20 p-3 rounded-full hover:bg-white/40 transition-all cursor-pointer">🌷</div>
        </div>
        {/* Button */}
        <button className="mt-8 bg-white/20 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-white/40 transition-all">
          Explore More
        </button>
        {/* Footer Note */}
        <p className="mt-10 text-white/60 text-sm">
          © 2025 FlowerShop. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
