export default function About() {
  return (
    <section className="max-w-6xl mx-auto py-16 px-6 grid md:grid-cols-2 gap-10">
      <div>
        <h2 className="text-3xl font-bold text-purple-600 mb-4">About Us</h2>
        <p className="text-gray-700 leading-relaxed">
          We provide the freshest flowers directly from farms. Our mission is
          to bring natural beauty into your life with our premium floral
          collection.Plants are vital to life on Earth, providing oxygen, food, 
          and medicine while supporting ecosystems. They help regulate the climate, 
          prevent soil erosion, and offer habitats for countless species. 
          Understanding their importance and protecting plant diversity is crucial 
          for sustaining our environment and improving human well-being.

        </p>
      </div>

      <img
        src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
        className="rounded-xl shadow-lg"
        alt="Flowers"
      />
    </section>
  );
}
