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
          <h1 className="text-5xl font-bold"> Lab Technician Training</h1>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto px-4 py-10 bg-white text-gray-800">
        <div className="md:col-span-5 space-y-6">
          <img
            src="/image/lab/lab-tech01.jpg"
            alt="lab-tech01"
            className="w-full h-auto  shadow-xl"
          />

          <img
            src="/image/lab/lab-768x578.webp"
            alt="lab"
            className="w-full h-auto  shadow-xl"
          />
        </div>

        <div className="md:col-span-7">
          <table className="w-full text-sm border border-gray-300 divide-y divide-gray-200">
            <tbody>
              <tr className="bg-blue-100">
                <td className="font-semibold px-4 py-2">COURSE NAME:</td>
                <td className="px-4 py-2">
                  Medical Laboratory Technology Training
                </td>
              </tr>
              <tr className="bg-orange-100">
                <td className="font-semibold px-4 py-2">CERTIFICATE:</td>
                <td className="px-4 py-2">
                  1) Certificate in Medical Laboratory Technician (CMLT)
                  <br />
                  2) Diploma in Medical Laboratory Technology (DMLT)
                </td>
              </tr>
              <tr className="bg-blue-100">
                <td className="font-semibold px-4 py-2">COURSE DURATION:</td>
                <td className="px-4 py-2">
                  For 1 year
                  <br />
                  For 2 years
                </td>
              </tr>
              <tr className="bg-orange-100">
                <td className="font-semibold px-4 py-2">
                  BOARD AND RECOGNITION:
                </td>
                <td className="px-4 py-2">
                  1. Central Bharat Sevak Samaj (BSS)
                  <br />
                  2. World Skill Council (WSC)
                  <br />
                  3. UGC Affiliated University
                  <br />
                  4. ISO Certified Global Technical Institute
                </td>
              </tr>
              <tr className="bg-blue-100">
                <td className="font-semibold px-4 py-2">SESSION:</td>
                <td className="px-4 py-2">
                  3 sessions (January, May, September)
                </td>
              </tr>
              <tr className="bg-orange-100">
                <td className="font-semibold px-4 py-2">NO. OF CLASSES:</td>
                <td className="px-4 py-2">2 classes per week (Sat & Sun)</td>
              </tr>
              <tr className="bg-blue-100">
                <td className="font-semibold px-4 py-2">
                  MINIMUM QUALIFICATION:
                </td>
                <td className="px-4 py-2">H.S pass.</td>
              </tr>
              <tr className="bg-orange-100">
                <td className="font-semibold px-4 py-2">DOCUMENTS REQUIRED:</td>
                <td className="px-4 py-2">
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
                <td className="font-semibold px-4 py-2">INTERNSHIP:</td>
                <td className="px-4 py-2">6 Months (Compulsory)</td>
              </tr>
            </tbody>
          </table>

          <div>
            <h4 className="text-lg font-semibold text-blue-800 mb-2">
              Special Modules for Skill Development:
            </h4>
            <table className="w-full text-sm border border-gray-300">
              <tbody>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-medium">MODULES</td>
                  <td className="px-4 py-2">
                    1) Personality Development & Grooming
                    <br />
                    2) Hands-on Practical Training
                    <br />
                    3) Workshop
                    <br />
                    4) Interview Session
                    <br />
                    5) Clinical Assessment
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-10 space-y-8 bg-white text-gray-800">
        <div>
          <p className="text-lg">
            Welcome to Global Technical Institute – The Best Medical
            <Link
              href="/"
              className="text-blue-600 font-semibold hover:underline"
            >
              Lab Technician Training Institute in Kolkata
            </Link>
          </p>

          <p className="mt-4">
            At Global Technical Institute, we take pride in being Kolkata’s
            leading
            <strong>
              Medical Lab Technician Training institute in Kolkata
            </strong>
            . Our comprehensive diploma program offers a rigorous curriculum to
            equip students with the necessary skills and knowledge to excel in
            medical laboratory technology.
          </p>

          <p className="mt-2">
            Backed by BSS (Promoted by Govt. of India) and ISO Certification,
            our training ensures top-tier learning and recognition.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Course Details:
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Course Name:</strong> Medical Lab Technician Training
            </li>
            <li>
              <strong>Certificate:</strong> Diploma in Medical Lab Technician
            </li>
            <li>
              <strong>Course Duration:</strong>
              <ul className="list-disc pl-6 mt-1 space-y-1">
                <li>1-year program</li>
                <li>2-year program</li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="flex justify-start">
          <figure className="text-center">
            <img
              src="/image/lab/lab3.webp"
              alt="lab technician training institute in kolkata"
              className="rounded shadow-md w-full max-w-md"
            />
            <figcaption className="text-sm mt-1 text-gray-600">
              lab technician training institute in Kolkata
            </figcaption>
          </figure>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Course Structure:
          </h2>
          <p className="mb-2">
            Our{" "}
            <strong>
              <Link
                href="https://globaltechnicalinstitute.com/lab-technician-training-institute"
                className="text-blue-600 hover:underline"
              >
                Medical Lab Technician Training Institute in Kolkata
              </Link>
            </strong>{" "}
            program blends theory with practical knowledge, offering hands-on
            training across all medical laboratory domains.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Sessions:
          </h2>
          <p className="mb-2">We offer three sessions throughout the year:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>January session</li>
            <li>May session</li>
            <li>September session</li>
          </ul>
          <p className="mt-2">
            Number of Classes: Students attend two weekly classes, balancing
            classroom learning and self-study.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-xl font-semibold text-blue-800 mb-2">
              Minimum Qualification:
            </h2>
            <p>
              Applicants must have passed their Higher Secondary (H.S)
              examinations to be eligible for our Medical Lab Technician
              Training program.
            </p>
          </div>
          <div>
            <figure className="text-center">
              <img
                src="/image/lab/lab4.jpeg"
                alt="lab technician training institute in kolkata"
                className="rounded shadow-md w-full max-w-md"
              />
              <figcaption className="text-sm mt-1 text-gray-600">
                lab technician training institute in Kolkata
              </figcaption>
            </figure>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Documents Required:
          </h2>
          <p>
            To complete the admission process, the following documents are
            necessary:
          </p>
          <ul className="list-disc pl-6 space-y-1 mt-2">
            <li>Six passport-sized photographs</li>
            <li>Attested copies of the last pass-out mark sheet</li>
            <li>Madhyamik admit card</li>
            <li>Any valid photo identification proof</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Special Modules for Skill Development:
          </h2>
          <p>
            We believe in holistic student development. Our dedicated
            personality development and grooming module improves communication,
            professional presence, and confidence—ensuring success in the
            medical field.
          </p>
        </div>

        <div className="bg-blue-50 p-6 rounded-md shadow-sm">
          <p>
            <strong>Enroll with Global Technical Institute today</strong> and
            start your journey to becoming a skilled Medical Lab Technician.
            With experienced faculty, state-of-the-art labs, and industry-ready
            curriculum—we deliver Kolkata’s best training.
          </p>
          <p className="mt-2">
            <Link href="/contact-us" className="text-blue-600 hover:underline">
              Contact us
            </Link>{" "}
            now to learn more or schedule a visit.
          </p>
        </div>

        <div className="space-y-3 pt-4">
          <p>
            <span className="font-bold">Name</span> : Global Technical Institute
            – Lab Technology Training Institute in Kolkata
            <br />
            <span className="font-bold">Address</span> : 25, Hara Mohan Ghosh Ln,
            Phoolbagan, Beleghata, Kolkata, West Bengal 700085
            <br />
            <span className="font-bold">Phone No.</span> : 092301 13485
            <br />
            <span className="font-bold">Map</span> :
          </p>
          <div className="relative w-full h-56 sm:h-64 md:h-72 rounded-xl overflow-hidden border border-gray-200 bg-neutral-900">
            <iframe
              title="Global Technical Institute – Lab Technology Training Institute in Kolkata"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.2134422045256!2d88.3874041!3d22.571119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277cf20cd39ef%3A0x6106e2d76bfc7062!2sGlobal%20Technical%20Institute%20-%20Lab%20Technology%20Training%20Institute%20in%20Kolkata!5e0!3m2!1sen!2sin!4v1796643370733!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      <Footer />
      <BackToTopButton />
    </>
  );
}

export default Page;
