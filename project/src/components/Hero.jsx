import React from "react";

const Hero = () => {
  const features = [
    {
      title: "Exceptional",
      subtitle: "Exceptional Quality",
      description:
        "Strict quality control procedures enable us to deliver flawless products.",
    },
    {
      title: "Safe",
      subtitle: "100% Safe Products",
      description:
        "Free from any banned substance or side effects when consumed as advised.",
    },
    {
      title: "Effective",
      subtitle: "Cost Effective",
      description:
        "We aim to deliver world-class products at the best price with zero compromise on results.",
    },
    {
      title: "Solution",
      subtitle: "One Stop Solution",
      description:
        "Wide variety of products enables the customer to find everything under one roof.",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="mb-12 font-heading text-3xl font-bold uppercase text-neutral-900 sm:text-4xl">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-lg border border-neutral-200 border-t-4 border-t-secondary bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <h3 className="mb-2 font-heading text-xl font-bold uppercase text-neutral-900">
                {feature.title}
              </h3>
              <h4 className="mb-3 text-lg font-semibold text-neutral-800">
                {feature.subtitle}
              </h4>
              <p className="text-sm text-neutral-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
