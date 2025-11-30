
  

export default function Header() {
  return (
    <header
      className="pt-28 pb-20 text-center bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url("https://tse3.mm.bing.net/th/id/OIP.zumFQkd1XXsrjVlbmle_GgHaDt?pid=Api&h=220&P=0")`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-bold from-purple-400/60 via-pink-300/60 to-green-300/60 backdrop-blur-sm"></div>

      {/* Text Content */}
      <div className="relative z-10">
        <h2 className="text-5xl font-bold text-green-900 drop-shadow-lg">
          Fresh & Beautiful Flowers
        </h2>
        <p className="text-lg mt-4 text-black max-w-xl mx-auto drop-shadow">
          Bring nature closer with our elegant handpicked flower collection.
        </p>
        <button className="mt-6 bg-gradient-to-rounded from-purple-500 to-pink-500 text-purple-600 px-6 py-3 rounded-full shadow-md hover:from-pink-600 hover:to-purple-600 transition-all">
          Shop Now
        </button>
      </div>
    </header>
  );
}
