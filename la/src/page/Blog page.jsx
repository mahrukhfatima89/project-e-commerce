export default function BlogPage() {
  return (
    <div className="pt-28 pb-16 text-center bg-gradient-to-rounded from-purple-200 via-pink-200 to-green-200 min-h-screen">
      <h2 className="text-4xl font-bold text-purple-700 mb-6">Our Blog</h2>

      <p className="text-gray-700 max-w-xl mx-auto text-lg">
        Welcome to our FlowerShop blog! Here you can find tips on flower care, gardening inspiration, and the latest floral trends.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-10">

        {/* Blog Card 1 */}
        <div className="bg-green-400 rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
          <img
            src=" https://tse1.mm.bing.net/th/id/OIP.J-qIWZhRmZiJMmY90oRJyAHaEo?pid=Api&h=220&P=0"
            alt="Flowers Tips"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h3 className="text-2xl font-semibold text-purple-700 mb-2">
            5 Tips for Long-Lasting Flowers
          </h3>
          <p className="text-gray-700">
            Learn how to keep your flowers fresh and beautiful for longer with these simple tips.
          </p>
        </div>

        {/* Blog Card 2 */}
        <div className="bg-green-400 rounded-xl shadow-md p-6 hover:shadow-lg transition-all">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.h8y1JfTtrKXyQaNE3PLz9QHaEK?pid=Api&h=220&P=0 "
            alt="Flower Arrangements"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h3 className="text-2xl font-semibold text-pink-700 mb-2">
            Top Flower Arrangements for Every Occasion
          </h3>
          <p className="text-gray-700">
            Discover beautiful arrangements perfect for birthdays, weddings, and home decor.
          </p>
        </div>

      </div>
    </div>
  );
}
