import { useState } from "react";

function Contact() {

  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();
    setIsLoading(true);

    const message = `New Website Inquiry

Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}
Phone: ${formData.phone}
Company: ${formData.company}

Message:
${formData.message}`;

    const whatsappNumber = "918077253544";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    setTimeout(() => {

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });

      setIsLoading(false);

    }, 500);

  };

  return (

    <section id="contact" className="py-20 px-4 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Let's Build Something Great
        </h2>

        <p className="text-center text-gray-500 mb-16 max-w-xl mx-auto">
          Ready to grow your business with a modern website? Let's discuss your project and bring your ideas to life.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-xl shadow max-w-xl mx-auto">

          <div className="grid sm:grid-cols-2 gap-4">

            <input
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              required
              className="border p-3 rounded-lg w-full"
            />

            <input
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              required
              className="border p-3 rounded-lg w-full"
            />

          </div>

          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="border p-3 rounded-lg w-full"
          />

          <div className="grid sm:grid-cols-2 gap-4">

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="border p-3 rounded-lg w-full"
            />

            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company"
              className="border p-3 rounded-lg w-full"
            />

          </div>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your business and the website you want to build..."
            rows="5"
            required
            className="border p-3 rounded-lg w-full"
          />

          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg"
          >
            {isLoading ? "Opening WhatsApp..." : "Send Message"}
          </button>

        </form>

      </div>

    </section>

  );
}

export default Contact;