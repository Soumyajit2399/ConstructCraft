function Features() {
  const features = [
    "Construction Cost Calculator",
    "Nearby Builder Finder",
    "Material Marketplace",
    "AI Construction Assistant",
    "Project Tracking",
    "Material Rate Dashboard",
  ];

  return (
    <section className="py-20 px-10 bg-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Features
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-gray-100 p-6 rounded-xl shadow"
          >
            <h3 className="text-xl font-semibold">
              {feature}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;