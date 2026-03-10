import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We analyze your business goals, audience, and requirements to create a clear project roadmap.",
    details: [
      "Business analysis",
      "Market research",
      "Requirements gathering",
      "Project roadmap",
    ],
  },
  {
    number: "02",
    title: "Design & Strategy",
    description:
      "We design modern, user-friendly interfaces and plan the best technical structure for your website.",
    details: [
      "UI/UX design",
      "Wireframing",
      "Technical architecture",
      "Performance planning",
    ],
  },
  {
    number: "03",
    title: "Development",
    description:
      "We develop fast, secure, and scalable websites using modern technologies and best practices.",
    details: [
      "Full-stack development",
      "Database design",
      "Integration setup",
      "Quality assurance",
    ],
  },
  {
    number: "04",
    title: "Testing & Launch",
    description:
      "We test your website to ensure it performs smoothly before launch.",
    details: [
      "QA testing",
      "Performance optimization",
      "Security audit",
      "Deployment",
    ],
  },
  {
    number: "05",
    title: "Support & Growth",
    description:
      "We provide ongoing support, updates, and optimization to keep your website performing at its best.",
    details: [
      "Technical support",
      "Bug fixes",
      "Performance monitoring",
      "Feature updates",
    ],
  },
];

function Process() {
  return (
    <section id="process" className="py-20 px-4">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16 space-y-4">

          <span className="bg-cyan-100 text-cyan-600 px-4 py-2 rounded-full text-sm font-medium">
            Our Process
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            How We Work
          </h2>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
           Our proven process ensures high-quality websites that help businesses grow online.
          </p>

        </div>

        {/* Steps */}

        <div className="space-y-6">

          {steps.map((step, index) => (

            <div
              key={index}
              className="p-6 md:p-8 border rounded-xl hover:shadow-lg transition-all border-l-4 border-l-cyan-500"
            >

              <div className="grid md:grid-cols-5 gap-6 items-start">

                {/* Number */}

                <div className="md:col-span-1">

                  <div className="w-16 h-16 rounded-lg bg-cyan-100 flex items-center justify-center">

                    <span className="text-2xl font-bold text-cyan-600">
                      {step.number}
                    </span>

                  </div>

                </div>

                {/* Content */}

                <div className="md:col-span-4">

                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-gray-500 mb-6">
                    {step.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">

                    {step.details.map((detail, i) => (

                      <div key={i} className="flex items-center gap-3">

                        <CheckCircle2 className="w-5 h-5 text-cyan-500 flex-shrink-0" />

                        <span className="text-sm text-gray-600">
                          {detail}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Process;