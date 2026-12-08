import React from "react";
import BackToTopButton from "@/components/BackToTopButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
import Link from "next/link";

function Page() {
  return (
    <>
      <Navbar />
      <div className="relative bg-gray-300 overflow-hidden top-0 z-0">
        {/* Background Image Layer */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: "url('/image/instit.jpg')" }} // replace with your image path
        ></div>
        <div className="flex justify-center text-center text-[#023b81] align-middle items-center  h-30">
          <h1 className="text-5xl font-bold"> OT Technician Training</h1>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto px-4 py-10 bg-white text-gray-800">
        <div className="md:col-span-5 space-y-6">
          <img
            src="/image/ot/ot1.jpg"
            alt="OT Training"
            className=" shadow-lg w-full object-cover"
          />
          <img
            src="/image/ot/ot_tehnician-400x300.webp"
            alt="OT Technician"
            className=" shadow-lg w-full object-cover"
          />
        </div>

        <div className="md:col-span-7">
          <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
            <table className="w-full text-sm text-left">
              <tbody>
                <tr className="bg-blue-100 text-gray-900 font-semibold">
                  <td className="px-4 py-3 w-1/3">COURSE NAME:</td>
                  <td className="px-4 py-3">OT Technology Training</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-3 font-medium">CERTIFICATE:</td>
                  <td className="px-4 py-3">
                    1) Certificate in Operation Theatre Technician
                    <br />
                    2) Diploma in Operation Theatre Technology
                  </td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-3 font-medium">COURSE DURATION:</td>
                  <td className="px-4 py-3">2 years</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-3 font-medium">
                    BOARD AND RECOGNITION:
                  </td>
                  <td className="px-4 py-3">
                    UGC Affiliated University
                    <br />
                    Our course is affiliated by World Skill Council (WSC) and
                    Central Bharat Sevak Samaj (BSS), a National Development
                    Agency established in 1952 by the Planning Commission, Govt.
                    of India.
                  </td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-3 font-medium">SESSION:</td>
                  <td className="px-4 py-3">
                    3 sessions (April, August, December)
                  </td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-3 font-medium">NO. OF CLASSES:</td>
                  <td className="px-4 py-3">
                    2 classes per week (Sat & Sun, 10 AM - 7 PM)
                  </td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-3 font-medium">
                    MINIMUM QUALIFICATION:
                  </td>
                  <td className="px-4 py-3">H.S Pass</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-3 font-medium">DOCUMENTS REQUIRED:</td>
                  <td className="px-4 py-3">
                    1) Photo (6 Copies)
                    <br />
                    2) Attested Copies of Last Pass out Mark Sheet
                    <br />
                    3) Madhyamik Admit Card
                    <br />
                    4) Any Photo I.D Proof
                  </td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-3 font-medium">INTERNSHIP:</td>
                  <td className="px-4 py-3">6 Months / 1 Year</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8">
            <h4 className="text-xl font-semibold text-blue-800 mb-2">
              Special Modules for Skill Development:
            </h4>
            <div className="bg-blue-100 border border-blue-300 rounded-md p-4">
              <p>
                1) Personality Development & Grooming Classes
                <br />
                2) Workshop
                <br />
                3) Hands-on Practical Classes & Demonstration Classes
                <br />
                4) Interview Session
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 bg-white">
        <div className="bg-white  p-6 md:p-10 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-700 mb-6">
            Specialized OT Technician Training
          </h2>

          <div className="space-y-5 text-gray-700 leading-relaxed text-justify">
            <p>
              Step into the dynamic world of operating theatres with
              <span className="font-semibold">
                Global Technical Institute’s specialized OT Technician Training
              </span>
              . Our comprehensive program blends theoretical knowledge with
              hands-on experience, preparing you for a rewarding career
              assisting surgeons in critical procedures.
            </p>

            <p>
              Throughout the course, you’ll delve into essential skills such as
              <span className="font-medium text-gray-800">
                sterilization techniques, surgical equipment management
              </span>
              , and{" "}
              <span className="font-medium text-gray-800">
                patient care protocols
              </span>
              . Our expert instructors provide personalized guidance and
              mentorship, ensuring you develop the confidence and proficiency
              necessary to excel in this crucial role.
            </p>

            <p>
              With cutting-edge facilities and immersive simulations, you’ll
              gain practical experience in a supportive learning environment.
              Upon completion, you’ll be equipped to contribute to{" "}
              <span className="font-semibold text-gray-700">
                patient safety
              </span>{" "}
              and surgical success as a skilled OT technician.
            </p>

            <p>
              Don’t miss this opportunity to unlock your potential in
              healthcare. Take the first step towards a fulfilling career by
              enrolling in
              <span className="font-semibold">
                OT Technician Training at Global Technical Institute
              </span>{" "}
              today.
              <Link
                href="/contact-us"
                className="text-blue-600 font-semibold underline hover:text-blue-800 transition"
              >
                Contact us
              </Link>
              to learn more and secure your spot in our upcoming cohort. Your
              future in the operating theatre awaits.
            </p>
          </div>

          <div className="space-y-3 mt-8 text-gray-800">
            <p>
              <span className="font-bold">Name</span> : Global Technical
              Institute – OT Technology Training Institute in Kolkata
              <br />
              <span className="font-bold">Address</span> : Hara Mohan Ghosh Ln,
              Phoolbagan, Beleghata, Kolkata, West Bengal 700085, India
              <br />
              <span className="font-bold">Phn No</span> : 09231551285
              <br />
              <span className="font-bold">Map</span> :
            </p>
            <div className="relative w-full h-56 sm:h-64 md:h-72 rounded-xl overflow-hidden border border-gray-200 bg-neutral-900">
              <iframe
                title="Global Technical Institute – OT Technology Training Institute in Kolkata"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.211608649085!2d88.3865014!3d22.5711876!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027744138c065f%3A0x86581b70cc3195a!2sGlobal%20Technical%20Institute%20-%20OT%20Technology%20Training%20Institute%20in%20Kolkata!5e0!3m2!1sen!2sin!4v1796643181250!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <BackToTopButton />
    </>
  );
}

export default Page;
