import { Mail, Phone, MapPin } from "lucide-react";

function ContactCards() {
  return (

    <section id="contact-cards" className="py-20 px-4 bg-gray-50">

      <div className="max-w-6xl mx-auto">

        <div className="grid md:grid-cols-2 gap-8">

          {/* VANSH CARD */}

          <div className="bg-white p-8 rounded-xl shadow">

            <h3 className="text-xl font-bold mb-3">
              Vansh Singhal 
              <span className="text-gray-500 text-base"> (B.Tech, ABES Engineering College)</span>
            </h3>

            <p className="text-gray-500 mb-6">
              Co-Founder of GrowthWebSolution helping businesses grow online with modern websites.
            </p>

            <div className="space-y-4">

              <div className="flex gap-3 items-center">
                <Phone size={18}/>
                <span>+918077253544</span>
              </div>

              <div className="flex gap-3 items-center">
                <MapPin size={18}/>
                <span>Adarsh Colony, Muzaffarnagar, Uttar Pradesh</span>
              </div>

              <div className="flex gap-3 items-center">
                <Mail size={18}/>
                <span>vanshsinghal271004@gmail.com</span>
              </div>

            </div>

          </div>

          {/* HARDIK CARD */}

          <div className="bg-white p-8 rounded-xl shadow">

            <h3 className="text-xl font-bold mb-3">
              Hardik Goel 
              <span className="text-gray-500 text-base"> (B.Tech, ABES Engineering College)</span>
            </h3>

            <p className="text-gray-500 mb-6">
              Co-Founder of GrowthWebSolution managing projects, client communication and development operations.
            </p>

            <div className="space-y-4">

              <div className="flex gap-3 items-center">
                <Phone size={18}/>
                <span>+918791255754</span>
              </div>

              <div className="flex gap-3 items-center">
                <MapPin size={18}/>
                <span>Patel Nagar, Muzaffarnagar, Uttar Pradesh</span>
              </div>

              <div className="flex gap-3 items-center">
                <Mail size={18}/>
                <span>goelhardik26@gmail.com</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}

export default ContactCards;