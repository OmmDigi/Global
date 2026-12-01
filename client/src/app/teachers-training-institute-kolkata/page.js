import React from "react";
import BackToTopButton from "@/components/BackToTopButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CourseAccordion from "@/components/CourseAccordion";
import "react-multi-carousel/lib/styles.css";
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
        <div className="flex justify-center text-center text-[#023b81] align-middle  items-center  h-30 ">
          <h1 className="text-5xl font-bold"> Teachers Training</h1>
        </div>
      </div>

      <div className="space-y-6 bg-white mt-10">
        <CourseAccordion
          title="Nursery, Montessori, Pre-Primary & Primary Teacher Training Courses"
          defaultOpen
        >
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto px-4 py-10 bg-white text-gray-800">
            <div className="md:col-span-5 space-y-6">
              <img
                src="image/teacters-training3.jpg"
                alt="jun-teach02"
                className="w-full rounded-lg shadow-md"
              />
              <img
                src="image/trachers-training4.jpg"
                alt="jun-teach03"
                className="w-full rounded-lg shadow-md"
              />
            </div>

            <div className="md:col-span-7">
              <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
                <tbody>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">COURSE NAME:</td>
                    <td className="px-4 py-2">Diploma Teachers’ Training</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      BOARD AND RECOGNITION:
                    </td>
                    <td className="px-4 py-2">
                      1) BSS Affiliated by Govt. of India
                      <br />
                      2) Certification from World Skill Council (WSC)
                      <br />
                      3) ISO Certified Global Technical Institute
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      NATURE OF CERTIFICATE:
                    </td>
                    <td className="px-4 py-2">
                      Diploma in Primary Teachers&apos; Training
                    </td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      MINIMUM QUALIFICATION:
                    </td>
                    <td className="px-4 py-2">
                      1) Nursery Teacher Training 10+2 (Higher Secondary)
                      <br />
                      2) Montessori Teacher Training 10+2 (Higher Secondary)
                      <br />
                      3) Pre-Primary Teacher Training 10+2 (Higher Secondary)
                      <br />
                      4) Primary Teacher Training Depends on the specific
                      programme and recognition requirements
                    </td>
                    <td></td>
                    <td></td>
                    <td></td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      COURSE DURATION:
                    </td>
                    <td className="px-4 py-2">1 Year</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">NO.OF CLASSES:</td>
                    <td className="px-4 py-2">
                      3 Classes/Week or Sat–Sun (Online & Offline)
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">SESSION:</td>
                    <td className="px-4 py-2">
                      3 Sessions (March, July & November)
                    </td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      DOCUMENTS REQUIRED:
                    </td>
                    <td className="px-4 py-2">
                      1) Photo (6 Copies)
                      <br />
                      2) Attested Copies of Last Passed Marksheet
                      <br />
                      3) Madhyamik Admit Card
                      <br />
                      4) Any Photo ID Proof
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="bg-gray-100 p-4 rounded-md">
                <h4 className="text-blue-800 font-semibold mb-2">
                  Special Modules for Skill Development:
                </h4>
                <p>
                  1) Computer
                  <br />
                  2) Spoken English
                  <br />
                  3) Grooming & Personality Development
                  <br />
                  4) Phonics
                  <br />
                  5) Abacus
                  <br />
                  6) Practice Teaching
                  <br />
                  7) AI Based Smart Class
                  <br />
                  8) Interview Session
                  <br />
                  9) Workshop
                  <br />
                  10) Story Telling Class
                  <br />
                  11) Class Management
                </p>
              </div>
            </div>
          </section>
        </CourseAccordion>

        <CourseAccordion title="Senior Teachers Training">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto px-4 py-10 bg-white text-gray-800">
            <div className="md:col-span-5 space-y-6">
              <img
                src="/image/teachers-training5.jpg"
                alt="Senior Teacher Training"
                className="rounded-lg shadow-md w-full max-w-md"
              />
            </div>

            <div className="md:col-span-7">
              <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
                <tbody>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">COURSE NAME:</td>
                    <td className="px-4 py-2">
                      Senior Teachers&apos; Training
                    </td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">CERTIFICATE:</td>
                    <td className="px-4 py-2">
                      Advanced Diploma in Elementary Education
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      COURSE DURATION:
                    </td>
                    <td className="px-4 py-2">2 years</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      BOARD & RECOGNITION:
                    </td>
                    <td className="px-4 py-2">
                      1) BSS Affiliated by Govt. of India
                      <br />
                      2) Certification from World Skill Council (WSC)
                      <br />
                      3) ISO Certified Global Technical Institute
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">SESSION:</td>
                    <td className="px-4 py-2">2 Sessions (May, November)</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">NO. OF CLASSES:</td>
                    <td className="px-4 py-2">
                      2 Days a Week (Online & Offline)
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      MINIMUM QUALIFICATION:
                    </td>
                    <td className="px-4 py-2">
                      12th Pass + Completion of Pre & Primary Teacher Training
                    </td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      DOCUMENTS REQUIRED:
                    </td>
                    <td className="px-4 py-2">
                      1) Photo (6 Copies)
                      <br />
                      2) Last Passed Mark Sheet (Attested)
                      <br />
                      3) Madhyamik Admit Card
                      <br />
                      4) Any Photo ID Proof
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="bg-gray-100 p-4 rounded-md">
                <h4 className="text-blue-800 font-semibold mb-2">
                  Special Modules for Skill Development:
                </h4>
                <p>
                  1) Personality Development & Grooming Session
                  <br />
                  2) Class Management System
                  <br />
                  3) Special Practical Session
                  <br />
                  4) AI Based Smart Class
                  <br />
                  5) Interview Related Session
                </p>
              </div>
            </div>
          </section>
        </CourseAccordion>
      </div>

      <section className="container mx-auto px-4 py-8 bg-white text-gray-800">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-center text-blue-900 mb-4">
            Best Teachers Training Institute in Kolkata – Global Technical
            Institute{" "}
          </h1>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-blue-900">
            Professional Teacher Training Courses in Kolkata
          </h2>
          <p>
            Are you passionate about teaching and inspiring young minds? Take
            the first step towards a rewarding career in education with{" "}
            <strong>
              Global Technical Institute, a leading Teacher Training Institute
              in Kolkata
            </strong>
            . We offer a range of professional teacher training programmes
            designed to develop your teaching knowledge, practical skills and
            confidence to work in early childhood and primary education.
          </p>
          <p>
            Whether you are looking for{" "}
            <strong>
              Nursery Teacher Training in Kolkata, Montessori Teacher Training
              in Kolkata, Pre-Primary Teacher Training in Kolkata, Primary
              Teacher Training in Kolkata or D.El.Ed. Teacher Training in
              Kolkata
            </strong>
            , our programmes help you build a strong foundation in teaching
            methodologies, child development and classroom management. With
            flexible online and offline learning options, practical teaching
            activities and additional skill development modules, we aim to
            prepare aspiring educators for the challenges of modern education.
          </p>
          <p className="font-bold">
            Begin your journey towards becoming a confident and skilled educator
            with Global Technical Institute!
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Board and Recognition:
          </h2>
          <p>
            At Global Technical Institute, we take pride in our affiliation with
            esteemed organizations. Our course is affiliated with World Skill
            Council (WSC) and Central Bharat Sevak Samaj (BSS), a National
            Development Agency established in 1952 by the Planning Commission,
            Govt. of India.
          </p>
        </div>

        <div className="mb-6">
          <img
            src="/image/Techers-training-institute-in-kolkata-400x300.webp"
            alt="Teachers training institute in Kolkata"
            className="rounded shadow-lg mb-4 w-full max-w-md mx-auto"
          />
        </div>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-blue-900">
            Minimum Educational Qualification for Teacher Training Courses
          </h2>
          <p>
            Planning to join a teacher training course in Kolkata? Understanding
            the minimum educational qualification is an important part of
            choosing the right programme.
          </p>
          <p>
            Here is a general overview of the eligibility information for the
            available courses:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="px-4 py-3 font-semibold">
                    Teacher Training Course
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    Minimum Educational Qualification
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-semibold">
                    Nursery Teacher Training
                  </td>
                  <td className="px-4 py-2">10+2 (Higher Secondary)</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-2 font-semibold">
                    Montessori Teacher Training
                  </td>
                  <td className="px-4 py-2">10+2 (Higher Secondary)</td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-semibold">
                    Pre-Primary Teacher Training
                  </td>
                  <td className="px-4 py-2">10+2 (Higher Secondary)</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-2 font-semibold">
                    Primary Teacher Training
                  </td>
                  <td className="px-4 py-2">
                    Depends on the specific programme and recognition
                    requirements
                  </td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-semibold">D.El.Ed.</td>
                  <td className="px-4 py-2">
                    10+2 with the minimum marks prescribed by the applicable
                    regulatory authority
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>Important:</strong> Eligibility requirements may vary
            according to the programme, awarding body and applicable regulatory
            guidelines. For D.El.Ed. and other regulated teacher education
            programmes, candidates should verify the current admission rules and
            recognition requirements before applying.
          </p>
          <p>
            Contact Global Technical Institute for programme-specific
            eligibility and admission guidance.
          </p>
        </div>
        <div className="mb-6 space-y-4">
          <h2 className="font-bold text-2xl text-blue-900">
            Course Duration and Schedule
          </h2>
          <p>
            At Global Technical Institute, we offer professional teacher
            training programmes with structured course durations to help
            aspiring educators develop the knowledge and practical skills
            required for a teaching career.
          </p>
          <h3 className="text-lg font-bold text-blue-800">
            Teacher Training Course Duration
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
              <thead>
                <tr className="bg-blue-900 text-white">
                  <th className="px-4 py-3 font-semibold">
                    Teacher Training Course
                  </th>
                  <th className="px-4 py-3 font-semibold">Course Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-semibold">
                    Nursery Teacher Training
                  </td>
                  <td className="px-4 py-2">1 Year</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-2 font-semibold">
                    Montessori Teacher Training
                  </td>
                  <td className="px-4 py-2">1 Year</td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-semibold">
                    Pre-Primary Teacher Training
                  </td>
                  <td className="px-4 py-2">1 Year</td>
                </tr>
                <tr className="bg-orange-100">
                  <td className="px-4 py-2 font-semibold">
                    Primary Teacher Training
                  </td>
                  <td className="px-4 py-2">1 Year</td>
                </tr>
                <tr className="bg-blue-100">
                  <td className="px-4 py-2 font-semibold">
                    D.El.Ed. (Diploma in Elementary Education)
                  </td>
                  <td className="px-4 py-2">2 Years</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-lg font-bold text-blue-800">
            Flexible Learning Options
          </h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Online and offline learning options</li>
            <li>Academic guidance and practical learning activities</li>
            <li>Programme-specific class schedules</li>
            <li>Skill development modules to enhance teaching abilities</li>
          </ul>
          <p>
            Whether you want to pursue Nursery, Montessori, Pre-Primary or
            Primary Teacher Training in Kolkata, you can choose a one-year
            programme based on your career goals. Candidates interested in
            D.El.Ed. can explore the two-year programme, subject to applicable
            admission and eligibility requirements.
          </p>
          <p className="font-bold">
            For course details, class timings, upcoming batches and admission
            information, contact Global Technical Institute today.
          </p>
          <p className="font-bold">Call Now: 9231551285 / 9230113485</p>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Session Details:
          </h2>
          <p>
            Sessions start in March, July, and November, offering flexibility to
            students.
          </p>
          <img
            src="image/best-teachers-training-institute-in-kolkata-300x300.webp"
            alt="Session"
            className="rounded shadow-lg mb-4 w-72 mx-auto"
          />
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-blue-800 mb-2">
            Documents Required:
          </h2>
          <ul className="list-disc pl-6">
            <li>Six passport-sized photographs</li>
            <li>Attested copies of last pass-out mark sheet</li>
            <li>Madhyamik admit card</li>
            <li>Valid photo ID proof</li>
          </ul>
        </div>

        <div className="mt-10 space-y-8 border-t border-gray-200 pt-8">
          <hr className="border-gray-200" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              Explore Our Professional Teacher Training Courses in Kolkata
            </h2>
            <p>
              Global Technical Institute offers different teacher training
              programmes for individuals who want to develop their teaching
              skills and explore opportunities in the education sector.
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  1. Nursery Teacher Training in Kolkata
                </h3>
                <p>
                  Our Nursery Teacher Training programme is designed for
                  aspiring educators interested in working with young children.
                  Develop an understanding of early childhood education, child
                  development, teaching activities and classroom management
                  techniques.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  2. Montessori Teacher Training in Kolkata
                </h3>
                <p>
                  Explore the Montessori approach to early childhood education
                  and learn how to create engaging learning experiences for
                  young children. Develop an understanding of child-centred
                  learning, activity-based teaching and foundational educational
                  methods.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  3. Pre-Primary Teacher Training in Kolkata
                </h3>
                <p>
                  Build the essential skills required to teach children at the
                  pre-primary level. Learn about early childhood development,
                  interactive teaching techniques, phonics, storytelling and
                  classroom activities.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  4. Primary Teacher Training in Kolkata
                </h3>
                <p>
                  Develop teaching knowledge and practical skills for
                  primary-level education. Explore lesson planning, classroom
                  management, student engagement and effective teaching
                  methodologies.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  5. D.El.Ed. Teacher Training in Kolkata
                </h3>
                <p>
                  D.El.Ed. (Diploma in Elementary Education) is a teacher
                  education programme focused on elementary-level teaching.
                  Candidates interested in this programme should check the
                  applicable admission eligibility, regulatory requirements and
                  programme-specific recognition details before applying.
                </p>
              </div>
            </div>
            <p className="font-bold">
              Contact Global Technical Institute to know about course
              availability, eligibility, duration and admission details.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              Why Choose Global Technical Institute – A Leading Teacher Training
              Institute in Kolkata?
            </h2>
            <p>
              Choosing the right Teacher Training Institute in Kolkata is an
              important step towards building your future in education. Global
              Technical Institute offers professional teacher training
              programmes designed to develop teaching skills, classroom
              management abilities and practical knowledge.
            </p>
            <p>
              Whether you are interested in Nursery, Montessori, Pre-Primary,
              Primary or D.El.Ed. Teacher Training in Kolkata, explore our
              available programmes and learning opportunities.
            </p>
            <h3 className="text-xl font-semibold text-blue-800">
              What Makes Global Technical Institute a Preferred Choice?
            </h3>
            <div className="space-y-3">
              <div>
                <p className="font-bold">
                  1. Comprehensive Teacher Training Programmes
                </p>
                <p>
                  Explore different teacher training programmes designed for
                  aspiring nursery, Montessori, pre-primary and primary
                  educators.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  2. Flexible Online &amp; Offline Classes
                </p>
                <p>
                  Choose a learning mode that suits your schedule with available
                  online and offline class options.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  3. Practical Teaching &amp; Skill Development
                </p>
                <p>
                  Develop essential teaching skills through practice teaching,
                  phonics, storytelling, classroom management and other skill
                  development modules.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  4. Experienced Faculty &amp; Academic Guidance
                </p>
                <p>
                  Receive academic guidance and support throughout your teacher
                  training journey.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  5. Additional Skill Development Modules
                </p>
                <p>
                  Enhance your professional abilities through computer training,
                  spoken English, grooming, personality development and
                  interview preparation.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  6. Career Guidance &amp; Placement Assistance
                </p>
                <p>
                  Receive career guidance and placement assistance to help you
                  explore teaching-related career opportunities.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  7. Certification &amp; Affiliation Information
                </p>
                <p>
                  Get information about the available certifications and
                  affiliations, including BSS and World Skill Council, as
                  applicable to the respective programme. Candidates should
                  confirm the specific awarding body and certification details
                  before admission.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  8. Convenient Learning for Students Across Kolkata
                </p>
                <p>
                  Students from Tollygunge, Shyambazar, Howrah, Baguiati, Salt
                  Lake, Dum Dum, Behala and other nearby areas can enquire about
                  available courses and class options.
                </p>
              </div>
            </div>
            <p className="font-bold">
              Start your journey towards becoming a skilled educator with Global
              Technical Institute!
            </p>
          </div>

          <hr className="border-gray-200" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              Special Modules for Skill Development
            </h2>
            <h3 className="text-xl font-semibold text-blue-800">
              Go Beyond Traditional Teacher Training with Additional Skill
              Development Modules
            </h3>
            <p>
              At Global Technical Institute, we focus on developing confident,
              skilled and career-ready educators. Along with professional
              teacher training courses, students get opportunities to enhance
              their communication, teaching techniques, classroom management and
              professional abilities through additional skill development
              modules.
            </p>
            <h3 className="text-xl font-semibold text-blue-800">
              Our Special Skill Development Modules
            </h3>
            <div className="space-y-3">
              <div>
                <p className="font-bold">1. Computer Training</p>
                <p>
                  Develop essential computer knowledge and digital skills for
                  modern teaching environments.
                </p>
              </div>
              <div>
                <p className="font-bold">2. Spoken English</p>
                <p>
                  Improve English communication, speaking confidence and
                  classroom interaction skills.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  3. Grooming &amp; Personality Development
                </p>
                <p>
                  Build confidence, professional etiquette, presentation skills
                  and a positive personality.
                </p>
              </div>
              <div>
                <p className="font-bold">4. Phonics</p>
                <p>
                  Learn phonics-based techniques to support children&apos;s
                  early reading and pronunciation skills.
                </p>
              </div>
              <div>
                <p className="font-bold">5. Abacus</p>
                <p>
                  Understand activity-based number learning and foundational
                  mathematical concepts.
                </p>
              </div>
              <div>
                <p className="font-bold">6. Practice Teaching</p>
                <p>
                  Develop practical teaching experience through classroom
                  demonstrations and teaching activities.
                </p>
              </div>
              <div>
                <p className="font-bold">7. AI-Based Smart Class</p>
                <p>
                  Explore technology-enabled teaching methods and digital
                  classroom tools.
                </p>
              </div>
              <div>
                <p className="font-bold">8. Interview Sessions</p>
                <p>
                  Prepare for interviews with communication practice and
                  professional presentation techniques.
                </p>
              </div>
              <div>
                <p className="font-bold">9. Workshops</p>
                <p>
                  Participate in interactive learning sessions and educational
                  skill-building activities.
                </p>
              </div>
              <div>
                <p className="font-bold">10. Storytelling Classes</p>
                <p>
                  Develop storytelling techniques to make learning engaging,
                  interactive and enjoyable for children.
                </p>
              </div>
              <div>
                <p className="font-bold">11. Classroom Management</p>
                <p>
                  Learn effective classroom organisation, student engagement and
                  discipline management techniques.
                </p>
              </div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-blue-800 mb-2">
                  Special Modules for Skill Development:
                </h2>
                <ul className="list-decimal pl-6">
                  <li>
                    <strong>
                      Personality Development and Grooming Session:
                    </strong>{" "}
                    Develop communication and interpersonal skills.
                  </li>
                  <li>
                    <strong>Senior Teachers Training:</strong> Learn advanced
                    methodologies from experienced educators.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              What Are the Benefits of Teacher Training?
            </h2>
            <p>
              Professional Teacher Training helps aspiring educators develop the
              knowledge, confidence and practical skills required to work in the
              education sector. Whether you choose Nursery, Montessori,
              Pre-Primary, Primary or D.El.Ed. Teacher Training, the right
              programme can help you understand modern teaching methods and
              children&apos;s learning needs.
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  1. Develop Professional Teaching Skills
                </h3>
                <p>
                  Learn how to plan lessons, communicate effectively and create
                  an engaging learning environment for young learners.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  2. Understand Child Psychology &amp; Development
                </h3>
                <p>
                  Gain an understanding of children&apos;s behaviour, learning
                  patterns and developmental needs.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  3. Learn Modern Teaching Methodologies
                </h3>
                <p>
                  Explore interactive teaching techniques, Montessori methods,
                  phonics, storytelling and activity-based learning.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  4. Improve Classroom Management Skills
                </h3>
                <p>
                  Develop the ability to manage classrooms, engage students and
                  create a positive learning atmosphere.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  5. Gain Practical Teaching Experience
                </h3>
                <p>
                  Build confidence through practice teaching, workshops,
                  demonstrations and other practical learning activities.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  6. Improve Communication &amp; Personality Development
                </h3>
                <p>
                  Enhance your spoken English, presentation skills, professional
                  communication and overall personality.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  7. Explore Different Teaching Career Opportunities
                </h3>
                <p>
                  Professional teacher training can help you explore
                  opportunities in nursery schools, preschools, Montessori
                  institutions, pre-primary schools and primary education
                  institutions, subject to the relevant qualification and
                  recruitment requirements.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  8. Flexible Learning Opportunities
                </h3>
                <p>
                  With online and offline learning options, students can explore
                  teacher training programmes according to their convenience.
                </p>
              </div>
            </div>
            <p className="font-bold">
              Take the first step towards a rewarding teaching career with
              Global Technical Institute!
            </p>
          </div>

          <hr className="border-gray-200" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              Teacher Training Courses Across Kolkata &amp; Nearby Areas
            </h2>
            <p>
              Looking for professional Teacher Training Courses in Kolkata?
              Global Technical Institute welcomes aspiring teachers from across
              Kolkata and nearby areas with flexible learning opportunities and
              a range of teacher training programmes.
            </p>
            <p>
              Whether you are interested in Nursery Teacher Training, Montessori
              Teacher Training, Pre-Primary Teacher Training, Primary Teacher
              Training or D.El.Ed., you can enquire about suitable training
              options to begin your teaching journey.
            </p>
            <p>We welcome enquiries from students residing in:</p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses for Students in Tollygunge
                </h3>
                <p>
                  Students from Tollygunge can enquire about our professional
                  teacher training programmes and available online and offline
                  learning options.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses for Students in Shyambazar
                </h3>
                <p>
                  Aspiring educators from Shyambazar can explore our Nursery,
                  Montessori, Pre-Primary and Primary Teacher Training
                  programmes.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses for Students in Howrah
                </h3>
                <p>
                  Students from Howrah can connect with Global Technical
                  Institute to learn about course details, eligibility and
                  admission opportunities.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses Near Baguiati
                </h3>
                <p>
                  Looking for a Teacher Training Institute near Baguiati?
                  Explore our teacher training programmes and enquire about
                  suitable learning options.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses for Students in Salt Lake
                </h3>
                <p>
                  Students from Salt Lake can enquire about our professional
                  teacher training courses and career guidance opportunities.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses for Students in Dum Dum
                </h3>
                <p>
                  Aspiring teachers from Dum Dum can explore different teacher
                  training programmes to develop their teaching knowledge and
                  skills.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-blue-800 mb-1">
                  Teacher Training Courses for Students in Behala
                </h3>
                <p>
                  Students from Behala can enquire about our available courses
                  and flexible learning opportunities.
                </p>
              </div>
            </div>
            <p>
              <strong>Note:</strong> The above locations refer to areas from
              which students can enquire. Please contact the institute for its
              exact campus location and available learning arrangements.
            </p>
          </div>

          <hr className="border-gray-200" />

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              Frequently Asked Questions About Teacher Training in Kolkata
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold">
                  1. Which Is the Best Teachers Training Institute in Kolkata?
                </h3>
                <p>
                  Global Technical Institute offers various professional teacher
                  training programmes, including Nursery, Montessori,
                  Pre-Primary, Primary and D.El.Ed. courses. With flexible
                  online and offline learning options, students can explore
                  suitable programmes to develop their teaching skills and
                  pursue a career in education.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  2. What Teacher Training Courses Are Available in Kolkata?
                </h3>
                <p>
                  Students looking for Teachers Training in Kolkata can explore
                  different programmes at Global Technical Institute, including
                  Nursery Teacher Training, Montessori Teacher Training,
                  Pre-Primary Teacher Training, Primary Teacher Training and
                  D.El.Ed., subject to programme availability.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  3. What Is the Minimum Qualification Required for Nursery
                  Teacher Training in Kolkata?
                </h3>
                <p>
                  Generally, candidates who have completed their 10+2 (Higher
                  Secondary) education can enquire about Nursery Teacher
                  Training in Kolkata. However, the exact eligibility criteria
                  may vary depending on the programme and awarding body.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  4. What Is the Eligibility for Montessori Teacher Training in
                  Kolkata?
                </h3>
                <p>
                  Montessori Teacher Training in Kolkata generally welcomes
                  candidates who have completed Higher Secondary (10+2).
                  Specific admission requirements may vary according to the
                  course structure and certification authority.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  5. Who Can Apply for Pre-Primary Teacher Training in Kolkata?
                </h3>
                <p>
                  Candidates interested in teaching young children can explore
                  Pre-Primary Teacher Training in Kolkata. The minimum
                  educational qualification and admission requirements depend on
                  the specific programme and its recognition requirements.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  6. What Is the Minimum Qualification for Primary Teacher
                  Training in Kolkata?
                </h3>
                <p>
                  The minimum qualification for Primary Teacher Training in
                  Kolkata depends on the specific programme, awarding body and
                  applicable recognition requirements. Contact Global Technical
                  Institute to understand the eligibility criteria before
                  applying.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  7. What Is the Eligibility for D.El.Ed. Teacher Training in
                  Kolkata?
                </h3>
                <p>
                  D.El.Ed. (Diploma in Elementary Education) admission
                  eligibility depends on the applicable regulatory guidelines
                  and admission rules. Candidates should check the prescribed
                  educational qualification and minimum marks requirements
                  before applying.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  8. Does Global Technical Institute Offer Online and Offline
                  Teacher Training Courses in Kolkata?
                </h3>
                <p>
                  Yes, Global Technical Institute offers flexible online and
                  offline learning options for its available teacher training
                  programmes. Students can enquire about the available learning
                  modes for their preferred course.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  9. How Long Does It Take to Complete a Teacher Training Course
                  in Kolkata?
                </h3>
                <p>
                  The duration of Teacher Training in Kolkata varies depending
                  on the selected programme, course structure and awarding body.
                  Contact the institute for the specific duration of Nursery,
                  Montessori, Pre-Primary, Primary and D.El.Ed. programmes.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  10. What Career Opportunities Are Available After Completing
                  Teacher Training in Kolkata?
                </h3>
                <p>
                  After completing an appropriate teacher training
                  qualification, candidates may explore career opportunities in
                  nursery schools, preschools, Montessori institutions,
                  pre-primary schools and primary education institutions,
                  depending on their qualifications and applicable recruitment
                  requirements.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  11. Can Students from Howrah, Tollygunge, Shyambazar and
                  Baguiati Apply for Teacher Training?
                </h3>
                <p>
                  Yes, students from Howrah, Tollygunge, Shyambazar, Baguiati
                  and other nearby areas can enquire about teacher training
                  programmes at Global Technical Institute. Online and offline
                  learning options may be available depending on the course.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  12. How Can I Get Admission to Global Technical Institute,
                  Kolkata?
                </h3>
                <p>
                  To enquire about admission, course fees, eligibility,
                  certification and available batches, contact Global Technical
                  Institute directly.
                </p>
              </div>

              <div>
                <h3 className="font-bold">
                  13. What career opportunities can I pursue after completing
                  the Primary Teacher’s Training program?
                </h3>
                <p>
                  Upon completing the program, you can explore teaching
                  positions in primary schools, both in the public and private
                  sectors. Consider opportunities in preschools, early childhood
                  education centres, and educational NGOs.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  14. Is the Primary Teacher’s Training program recognized
                  globally?{" "}
                </h3>
                <p>
                  While our program holds recognition and affiliations at the
                  national level, the impact and applicability of your training
                  can extend globally, as the principles of the Montessori
                  Method are widely respected and practised worldwide.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  15. Can I pursue the course while working or studying
                  simultaneously?
                </h3>
                <p>
                  Our flexible scheduling options allow you to balance your
                  course commitments with other obligations. You can choose
                  between online and offline classes to suit your convenience.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  16. What support do you provide during the course duration?
                </h3>
                <p>
                  Alongside comprehensive coursework, you will receive mentoring
                  and guidance from our experienced faculty members. We also
                  provide resources, including study materials and access to
                  online learning platforms, to support your academic journey.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  17. Is financial assistance available for the course?{" "}
                </h3>
                <p>
                  We understand the importance of accessibility. We offer
                  various financial assistance programs and scholarships to
                  eligible students. Please reach out to our admissions
                  department for further details.
                </p>
              </div>
            </div>
          </div>

          <div className="text-start mt-10">
            <h2 className="text-2xl font-bold text-blue-900">Conclusion</h2>
            <p className="mt-4 text-lg">
              Embark on a fulfilling journey as a primary school teacher with
              Global Technical Institute’s Primary Teacher’s Training program.
              Gain the necessary skills, knowledge, and certification to impact
              young learners’ lives positively. Our recognized institute,
              comprehensive curriculum, and focus on skill development ensure
              that you are well-prepared for the dynamic field of education.
              Enrol today and shape the future, one student at a time.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-900">
              Start Your Journey Towards a Teaching Career!
            </h2>
            <p>
              Are you ready to turn your passion for teaching into a
              professional journey? Join Global Technical Institute and explore
              professional teacher training programmes designed to help you
              develop teaching knowledge, practical skills and confidence.
            </p>
            <p>
              Whether you are interested in Nursery, Montessori, Pre-Primary,
              Primary or D.El.Ed. Teacher Training in Kolkata, our team can help
              you understand the available courses, eligibility requirements and
              admission process.
            </p>
            <p className="font-bold">
              Enquire Today and Take Your First Step Towards a Teaching Career!
            </p>
          </div>
        </div>

        <Link
          href="/contact-us"
          className="inline-block mt-4 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-full transition"
        >
          Contact us
        </Link>
        <p>
          <span className="font-bold">Name</span> : Global Technical Institute –
          Teacher Training Institute in Kolkata
          <br />
          <span className="font-bold">Address</span> : 17a, Hara Mohan Ghosh Ln,
          Phool Bagan, Beleghata, Kolkata, West Bengal 700085
          <br />
          <span className="font-bold">Phone Number </span> : 9231551285
          <br />
          {/* Map: */} <span className="font-bold">Map</span> :
          <div className="relative w-full h-56 sm:h-64 md:h-72 rounded-xl overflow-hidden border border-white/15 bg-neutral-900">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.2023098223276!2d88.3863875!3d22.5715355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027666bd500a2d%3A0xd60638f6c98f8616!2sGlobal%20Technical%20institute%20-%20Teacher%20Training%20Institute%20in%20Kolkata!5e0!3m2!1sen!2sin!4v1790160608653!5m2!1sen!2sin"
              width="100%"
              height="100%"
              // style="border:0;"
              // allowfullscreen
              loading="lazy"
              // referrerpolicy="strict-origin-when-cross-origin"
            />
          </div>
        </p>
      </section>

      <Footer />
      <BackToTopButton />
    </>
  );
}

export default Page;
