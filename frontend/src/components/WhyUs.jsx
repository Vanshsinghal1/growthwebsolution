import {
  Award,
  Target,
  Lightbulb,
  Users,
  Rocket,
  BarChart3,
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Industry Expertise",
    description:
      "We understand the needs of modern businesses and create websites tailored for industries like schools, gyms, restaurants, and more.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Every project is built with performance, user experience, and business growth in mind.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We use modern technologies and design trends to build fast, scalable, and future-ready websites.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description:
      "We provide ongoing support and maintenance to keep your website secure, updated, and performing smoothly.",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    description:
      "Our streamlined development process ensures quick delivery without compromising quality.",
  },
  {
    icon: BarChart3,
    title: "Scalability",
    description:
      "Our solutions are designed to grow with your business, whether you're a startup or an expanding company.",
  },
];

function WhyUs() {
  return (
    <section id="why-us" className="py-20 px-4 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16 space-y-4">

          <span className="bg-cyan-100 text-cyan-600 px-4 py-2 rounded-full text-sm font-medium">
            Why Choose Us
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Sets Us Apart
          </h2>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Not just developers, your partners in digital growth.”
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <div
                key={index}
                className="p-6 border rounded-xl hover:shadow-lg transition-all bg-white"
              >

                <div className="mb-4">

                  <div className="w-12 h-12 rounded-lg bg-cyan-100 flex items-center justify-center">

                    <Icon className="w-6 h-6 text-cyan-600" />

                  </div>

                </div>

                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {reason.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                  {reason.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default WhyUs;