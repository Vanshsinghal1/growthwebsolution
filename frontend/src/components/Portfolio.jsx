import { ArrowUpRight } from "lucide-react";

const cases = [
  {
    title: "Incredible Public School Digital Platform",

    description:
      "A responsive and user-friendly school website built to present academic programs, admission details, CBSE information, and campus activities while providing easy navigation for parents and students.",

    tags: ["Education Website", "UI/UX", "Frontend Development"],

    metrics: "Enhanced online visibility and streamlined access to school information",

    link: "https://ips-balia.netlify.app/"
  },

  {
    title: "Apex Fitness",
    description:
     "A modern gym and fitness platform where users can explore workout programs, track their fitness progress, and get guidance for strength training, weight loss, and a healthier lifestyle.",
    tags: ["Fitness", "Health", "Workout Tracking"],
    metrics: "3x membership growth in 6 months",
    link: "https://apex-fitness-demo.netlify.app/"
  },

  {
    title: "College Admission Managment System",
    description:
      "A full-stack web application that streamlines the college admission process by allowing students to register, submit documents, pay admission fees, and receive a virtual ID card after successful verification.",
    tags: ["Education", "Admission System", "Full Stack"],
    metrics: "Reduced manual admission workload by 70%",
    link: "https://admission-management-system-t5i6-croc3ep54.vercel.app/"
  },
];

function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16 space-y-4">

          <span className="bg-cyan-100 text-cyan-600 px-4 py-2 rounded-full text-sm font-medium">
            Portfolio
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Projects That Drive Results
          </h2>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            See how we've helped the lot of businesses to transform their digital presence and revenue.
          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {cases.map((project, index) => (

            <div
              key={index}
              className="p-6 border rounded-xl hover:shadow-lg hover:border-cyan-400 transition-all group cursor-pointer relative"
            >

              {/* Arrow Link */}

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 right-4 text-cyan-500 hover:scale-110 transition"
              >
                <ArrowUpRight className="w-5 h-5" />
              </a>

              <div className="mb-4">

                <h3 className="font-semibold text-gray-900 text-lg mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-500 text-sm">
                  {project.description}
                </p>

              </div>

              <div className="space-y-4 mt-6 pt-6 border-t">

                {/* Tags */}

                <div className="flex flex-wrap gap-2">

                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-cyan-100 text-cyan-600 text-xs px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}

                </div>

                {/* Metrics */}

                <p className="text-sm font-medium text-cyan-600">
                  ✓ {project.metrics}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Portfolio;