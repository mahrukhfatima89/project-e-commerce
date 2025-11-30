export default function Products({ addToCart }) {
  const products = [
    { id: 1, name: "Rose Bouquet", price: 20, img: "https://tse3.mm.bing.net/th/id/OIP.HSTN4qlzZ_O8QwB13w8SogHaHa?pid=Api&h=220&P=0" },
    { id: 2, name: "Tulip Flowers", price: 15, img: "https://tse2.mm.bing.net/th/id/OIP.xGsdCxB_JvXE80zH9h_CoQHaE5?pid=Api&h=220&P=0 " },
    { id: 3, name: "Sunflower Pot", price: 18, img: " https://tse4.mm.bing.net/th/id/OIP.c5S6MAz5Kr6jh0mXYTeKSQHaE8?pid=Api&h=220&P=0" },
    { id: 4, name: "Orchid Plant", price: 25, img: " https://tse3.mm.bing.net/th/id/OIP.7iPwjuvOGZeNt0opv9wV8QHaFj?pid=Api&h=220&P=0" },
    { id: 5, name: "Lavender Bunch", price: 12, img: " https://tse3.mm.bing.net/th/id/OIP.EudA9b8uSzPW4iusWLm8sgAAAA?pid=Api&h=220&P=0" },
    { id: 6, name: "Jasmine Pot", price: 14, img: " https://tse2.mm.bing.net/th/id/OIP.L1g0mtwjbJ-34kSdzLyExQHaHa?pid=Api&h=220&P=0" },
    { id: 7, name: "Daisy Flowers", price: 10, img: " https://tse2.mm.bing.net/th/id/OIP.DwKCz93o_qu5sCiMBqLCHwHaHq?pid=Api&h=220&P=0" },
    { id: 8, name: "Lily Bouquet", price: 22, img: " https://tse1.mm.bing.net/th/id/OIP.dh5wV6FRdrk2AtuXGmqU6AHaIZ?pid=Api&h=220&P=0" }
  ];

  return (
    <section className="max-w-6xl mx-auto py-16 px-6">
      <h2 className="text-3xl font-bold text-purple-600 mb-6">Our Products</h2>

      <div className="grid md:grid-cols-4 gap-8">
        {products.map((item) => (
          <div key={item.id} className="bg-white shadow-lg p-4 rounded-xl">
            <img src={item.img} className="h-40 w-full object-cover rounded-lg" />
            <h3 className="text-xl font-semibold mt-3">{item.name}</h3>
            <p className="text-gray-600">${item.price}</p>

            <button
              onClick={() => addToCart(item)}
              className="mt-3 w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
