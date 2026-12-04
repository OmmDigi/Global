import React from "react";
import BackToTopButton from "@/components/BackToTopButton";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import CourseAccordion from "@/components/CourseAccordion";
import "react-multi-carousel/lib/styles.css";
import Link from "next/link";
import Image from "next/image";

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
          <h1 className="text-5xl font-bold"> Nursing Training</h1>
        </div>
      </div>

      <div className="space-y-6 bg-white mt-10">
        <CourseAccordion
          title="Auxiliary Nursing and Midwifery (ANM)"
          defaultOpen
        >
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto px-4 py-10 bg-white text-gray-800">
            <div className="md:col-span-5 space-y-6">
              <img
                src="image/nursing/nurse-tra01.jpg"
                alt="jun-teach02"
                className="w-full rounded-lg shadow-md"
              />
              <img
                src="image/nursing/nurse-tra02a.jpg"
                alt="jun-teach03"
                className="w-full rounded-lg shadow-md"
              />
            </div>

            <div className="md:col-span-7">
              <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
                <tbody>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">COURSE NAME:</td>
                    <td className="px-4 py-2">
                      Auxiliary Nursing and Midwifery (ANM)
                    </td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">CERTIFICATE:</td>
                    <td className="px-4 py-2">
                      Govt. Registered Certificate on Auxiliary Nursing &
                      Midwifery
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
                      BOARD AND RECOGNITION:
                    </td>
                    <td className="px-4 py-2">
                      1) BSS Promoted by Govt. of India
                      <br />
                      2) ISO Certified Global Technical Institute
                      <br />
                      {/* 3) Affiliated Partner NSDC */}
                      3) Certification from World Skill Council (WSC)
                    </td>
                  </tr>

                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">SESSION:</td>
                    <td className="px-4 py-2">3 Sessions (Jan, May, Sep)</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">NO.OF CLASSES:</td>
                    <td className="px-4 py-2">
                      2 classes per week (Sat & Sun, 10 AM - 3 PM)
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      MINIMUM QUALIFICATION:
                    </td>
                    <td className="px-4 py-2">10 th pass.</td>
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
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">INTERNSHIP:</td>
                    <td className="px-4 py-2">6 Months / 1 Year</td>
                  </tr>
                </tbody>
              </table>

              <div className="bg-gray-100 p-4 rounded-md">
                <h4 className="text-blue-800 font-semibold mb-2">
                  Special Modules for Skill Development:
                </h4>
                <p>
                  1) Personality Development and Grooming Session
                  <br />
                  2) Interview Related Session
                  <br />
                  3) Hands-on Practical Training
                  <br />
                  4) Workshop
                  <br />
                  5) Emergency & Assessment Session
                </p>
              </div>
            </div>
          </section>
        </CourseAccordion>

        <CourseAccordion title="General Nursing Midwifery">
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto px-4 py-10 bg-white text-gray-800">
            <div className="md:col-span-5 space-y-6">
              <img
                src="/image/nursing/ANM-768x466.jpg"
                alt="Senior Teacher Training"
                className="rounded-lg shadow-md w-full max-w-md"
              />
            </div>

            <div className="md:col-span-7">
              <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
                <tbody>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">COURSE NAME:</td>
                    <td className="px-4 py-2">General Nursing Midwifery</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">CERTIFICATE:</td>
                    <td className="px-4 py-2">GNM Certificate</td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      COURSE DURATION:
                    </td>
                    <td className="px-4 py-2">3 years 6 month</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      BOARD & RECOGNITION:
                    </td>
                    <td className="px-4 py-2">WBNC & INC Approved College</td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">SESSION:</td>
                    <td className="px-4 py-2">Only 1 session</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      MINIMUM QUALIFICATION:
                    </td>
                    <td className="px-4 py-2">H.S pass</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </CourseAccordion>
      </div>

      <section className="py-4 px-4 bg-gray-50 text-gray-800">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="mt-10 space-y-6 ">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900">
              Nursing Training in Kolkata – ANM and GNM Courses at Global
              Technical Institute
            </h2>
            <p>
              Are you looking for the right nursing training institute in
              Kolkata? Do you want to build a career in healthcare and learn how
              to care for patients? Choosing the right nursing course is an
              important step towards your future.
            </p>
            <p>
              At <strong>Global Technical Institute</strong>, we understand that
              students and parents need clear information before choosing a
              nursing course. They want to know about course duration,
              eligibility, admission requirements, practical training,
              certificates, career opportunities and future study options.
            </p>
            <p>
              This page provides a detailed guide to{" "}
              <strong>ANM (Auxiliary Nursing and Midwifery)</strong> and{" "}
              <strong>GNM (General Nursing and Midwifery)</strong>. You can
              learn about the difference between these two courses, their
              subjects, admission process, career scope and the important points
              to check before taking admission.
            </p>
            <p>
              Our aim is to help students make an informed decision about
              nursing education.
            </p>
            <p>
              <strong>
                Interested in ANM or GNM nursing training in Kolkata?
              </strong>{" "}
              Contact Global Technical Institute to learn about the current
              course structure, admission requirements, batch availability and
              applicable certification details.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              About Global Technical Institute
            </h2>
            <p>
              Global Technical Institute is a training institute located in
              Beliaghata, Kolkata. We provide career-oriented training
              programmes for students who want to develop practical knowledge
              and professional skills.
            </p>
            <p>
              We understand that healthcare education requires responsibility,
              discipline, patience and a strong interest in helping people.
              Nursing is not only about learning medical terms. It is also about
              understanding patients, following instructions, maintaining
              hygiene and supporting people during treatment and recovery.
            </p>
            <p>Our nursing course information focuses on two programmes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>ANM – Auxiliary Nursing and Midwifery</strong>
              </li>
              <li>
                <strong>GNM – General Nursing and Midwifery</strong>
              </li>
            </ul>
            <p>
              Students should understand the course structure and the
              certificate or qualification awarded before enrolling. The
              recognition and registration status of a nursing programme are
              important because they can affect a student&apos;s ability to work
              as a registered nurse.
            </p>

            <h2 className="text-xl font-semibold mt-8">
              Board and Recognition:
            </h2>
            <div className="flex flex-col items-center">
              <Image
                src="/image/nursing/nurse03.webp"
                alt="nursing training institute in kolkata"
                width={400}
                height={300}
                className="rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 mt-2">
                Nursing training institute in Kolkata
              </p>
            </div>

            <p>
              At Global Technical Institute, we take pride in our affiliation
              with esteemed organizations. Our course is affiliated with World
              Skill Council (WSC) and Central Bharat Sevak Samaj (BSS), a
              National Development Agency established in 1952 by the Planning
              Commission, Govt. of India.
            </p>

            <h2 className="text-xl font-semibold mt-8">
              Course Structure and Schedule:
            </h2>
            <p>
              The ANM course consists of three sessions — January, May, and
              September. Each session spans two years, allowing you to complete
              the course at your own pace. We understand the importance of
              balancing your studies with other commitments, so we offer two
              weekly classes, ensuring flexibility and convenience for our
              students.
            </p>

            <div className="flex flex-col items-center">
              <Image
                src="/image/nursing/nurse-4.jpeg"
                alt="nursing training institute in kolkata"
                width={400}
                height={300}
                className="rounded-lg shadow-md"
              />
              <p className="text-sm text-gray-600 mt-2">
                Nursing training institute in Kolkata
              </p>
            </div>
            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              What Is Nursing Training?
            </h2>
            <p>
              Nursing training prepares students to understand patient care,
              basic healthcare practices, hygiene, health education and the
              responsibilities of nursing professionals.
            </p>
            <p>
              A nursing student learns how to support patients, communicate with
              families, follow healthcare instructions and work responsibly in a
              healthcare environment.
            </p>
            <p>Nursing education may include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Basic human anatomy and physiology</li>
              <li>Fundamentals of nursing</li>
              <li>Personal hygiene and patient care</li>
              <li>Nutrition and health education</li>
              <li>First aid and emergency support</li>
              <li>Infection prevention and control</li>
              <li>Maternal and child healthcare</li>
              <li>Community health</li>
              <li>Communication with patients</li>
              <li>Professional ethics and responsibilities</li>
            </ul>
            <p>
              The exact subjects, practical hours, clinical training and
              examinations depend on the course and the applicable curriculum.
            </p>
            <p>
              Nursing is a service-oriented profession. Students should be ready
              to learn, practise regularly and follow professional standards.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              ANM Course – Auxiliary Nursing and Midwifery
            </h2>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              What Is an ANM Course?
            </h3>
            <p>
              ANM stands for Auxiliary Nursing and Midwifery. It is a
              nursing-related programme that focuses on basic healthcare,
              maternal care, child health and community health services.
            </p>
            <p>
              The programme introduces students to essential healthcare
              responsibilities. These may include supporting mothers and
              children, promoting hygiene, providing health education and
              assisting with basic patient care under the applicable
              professional guidelines.
            </p>
            <p>
              ANM is especially connected with community-level healthcare and
              maternal and child health services.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              ANM Course Duration
            </h3>
            <p>
              The West Bengal Nursing Council lists the recognised Auxiliary
              Nursing and Midwifery (Revised) programme as a{" "}
              <strong>two-year course</strong>.
            </p>
            <p>
              Students should confirm the duration and structure of the
              particular programme they are considering. The duration of a
              training or certificate programme should not automatically be
              treated as the duration of a recognised ANM qualification.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              ANM Eligibility
            </h3>
            <p>
              Eligibility depends on the programme and its awarding or
              regulatory body.
            </p>
            <p>
              For the recognised ANM(R) admission route in West Bengal, students
              should check the latest official eligibility rules. The West
              Bengal Nursing Council lists 10+2 as the entry-level qualification
              for its ANM programme.
            </p>
            <p>
              The WBJEEB entrance and admission rules may also include
              conditions relating to age, domicile, gender, marks and medical
              fitness.
            </p>
            <p>
              <strong>Important:</strong> GTI&apos;s existing course page
              mentions Class 10 as the minimum qualification for its advertised
              ANM training. Students must contact the institute to confirm the
              exact awarding body, qualification and eligibility applicable to
              the current batch. Do not assume that a separate training
              certificate is equivalent to a WBNC-recognised ANM qualification.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              What Do Students Learn in ANM?
            </h3>
            <p>
              The ANM curriculum is designed around basic healthcare and
              community health responsibilities. Depending on the approved
              syllabus, learning areas may include:
            </p>
            <div className="space-y-3">
              <div>
                <p className="font-bold">1. Fundamentals of Nursing</p>
                <p>
                  Students are introduced to basic nursing principles, patient
                  comfort, personal care, cleanliness and safe practices.
                </p>
              </div>
              <div>
                <p className="font-bold">2. Community Health Nursing</p>
                <p>
                  Students learn about health awareness, disease prevention,
                  sanitation and the importance of healthcare services in local
                  communities.
                </p>
              </div>
              <div>
                <p className="font-bold">3. Maternal Healthcare</p>
                <p>
                  This area introduces the health needs of women during
                  pregnancy and after childbirth. Students learn about maternal
                  health awareness and the importance of timely professional
                  care.
                </p>
              </div>
              <div>
                <p className="font-bold">4. Child Healthcare</p>
                <p>
                  Students learn about child health, nutrition, hygiene, growth
                  and development, and preventive healthcare.
                </p>
              </div>
              <div>
                <p className="font-bold">5. Nutrition and Health Education</p>
                <p>
                  Students understand the importance of balanced nutrition,
                  healthy habits and communicating basic health information.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  6. First Aid and Basic Emergency Support
                </p>
                <p>
                  Students are introduced to the importance of immediate
                  support, recognising emergencies and following appropriate
                  medical instructions.
                </p>
              </div>
              <div>
                <p className="font-bold">7. Infection Prevention</p>
                <p>
                  Students learn why hand hygiene, cleanliness, safe handling
                  practices and infection prevention are important in healthcare
                  settings.
                </p>
              </div>
            </div>
            <p>
              The final syllabus must always follow the applicable approved
              curriculum.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Who Should Consider ANM?
            </h3>
            <p>ANM may be suitable for students who:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Have a genuine interest in healthcare and community service.
              </li>
              <li>Want to learn about maternal and child healthcare.</li>
              <li>Are comfortable communicating with different people.</li>
              <li>Can work with patience and responsibility.</li>
              <li>
                Are willing to follow healthcare rules and professional
                instructions.
              </li>
              <li>
                Want to explore an entry-level nursing-related career pathway.
              </li>
            </ul>
            <p>
              Students should check the formal eligibility and recognition
              requirements before selecting a course.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              GNM Course – General Nursing and Midwifery
            </h2>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              What Is a GNM Course?
            </h3>
            <p>
              GNM stands for General Nursing and Midwifery. It is a nursing
              diploma programme designed to prepare students for broader nursing
              responsibilities.
            </p>
            <p>
              The programme covers different areas of nursing care, including
              medical and surgical patient care, community health, maternal
              healthcare, child health and nursing fundamentals.
            </p>
            <p>
              GNM students learn how nursing professionals support patients in
              different healthcare situations. The course also focuses on
              communication, observation, patient safety, clinical
              responsibilities and professional conduct.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              GNM Course Duration
            </h3>
            <p>
              The West Bengal Nursing Council lists the recognised General
              Nursing and Midwifery programme as a{" "}
              <strong>three-year course</strong>.
            </p>
            <p>
              The current admission rules and approved curriculum should be
              checked before taking admission. Students should also confirm
              whether the programme includes any additional internship or
              practical requirements under the applicable regulations.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              GNM Eligibility
            </h3>
            <p>
              For the recognised GNM admission route, students generally need to
              meet the 10+2 qualification and other conditions specified by the
              relevant authorities.
            </p>
            <p>
              The West Bengal Nursing Council lists 10+2 as the entry-level
              qualification for GNM. The WBJEEB admission bulletin also
              specifies additional conditions, which may include age, domicile,
              marks, English and medical fitness.
            </p>
            <p>
              Students should read the latest official admission notification
              before applying because eligibility rules can change.
            </p>
            <p>
              <strong>Important:</strong> Before enrolling in any GNM programme,
              confirm the institute&apos;s current approval, the awarding or
              examining authority, the approved intake and the qualification
              that students receive after completing the course.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              What Do Students Learn in GNM?
            </h3>
            <p>
              The GNM curriculum covers a wider range of nursing subjects. The
              exact syllabus depends on the applicable regulatory curriculum.
            </p>
            <div className="space-y-3">
              <div>
                <p className="font-bold">1. Nursing Foundations</p>
                <p>
                  Students learn basic nursing principles, patient observation,
                  personal care, safety and professional responsibilities.
                </p>
              </div>
              <div>
                <p className="font-bold">2. Anatomy and Physiology</p>
                <p>
                  Students study the structure of the human body and how
                  different body systems work.
                </p>
              </div>
              <div>
                <p className="font-bold">3. Medical-Surgical Nursing</p>
                <p>
                  This area introduces nursing care for patients with different
                  medical and surgical conditions. Students learn about patient
                  observation, care planning and following treatment
                  instructions.
                </p>
              </div>
              <div>
                <p className="font-bold">4. Community Health Nursing</p>
                <p>
                  Students learn about public health, health awareness, disease
                  prevention and healthcare services for communities.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  5. Midwifery and Obstetrical Nursing
                </p>
                <p>
                  Students study maternal health, pregnancy-related care,
                  childbirth and postnatal care within the scope of their
                  approved training.
                </p>
              </div>
              <div>
                <p className="font-bold">6. Child Health Nursing</p>
                <p>
                  Students learn about child development, common health needs,
                  nutrition and nursing care for children.
                </p>
              </div>
              <div>
                <p className="font-bold">7. Mental Health Nursing</p>
                <p>
                  Students are introduced to mental health awareness,
                  communication and supportive nursing care.
                </p>
              </div>
              <div>
                <p className="font-bold">8. Nutrition</p>
                <p>
                  Students learn about food, nutrients, balanced diets and the
                  role of nutrition in health and recovery.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  9. Nursing Administration and Professional Practice
                </p>
                <p>
                  Students learn about professional conduct, teamwork, nursing
                  records and responsibilities within healthcare settings.
                </p>
              </div>
              <div>
                <p className="font-bold">10. Practical and Clinical Learning</p>
                <p>
                  Recognised nursing programmes include practical learning as
                  prescribed by the relevant curriculum. Students should verify
                  the clinical training arrangements and approved training
                  facilities before admission.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Who Should Consider GNM?
            </h3>
            <p>GNM may be suitable for students who:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Have an interest in hospital and patient care.</li>
              <li>Want to study different areas of nursing.</li>
              <li>Are comfortable working in a team.</li>
              <li>Can communicate with patients and their families.</li>
              <li>Are ready for classroom learning and practical training.</li>
              <li>
                Can follow professional rules and healthcare instructions.
              </li>
              <li>
                Want to pursue a formal nursing qualification through an
                appropriately recognised programme.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Difference Between ANM and GNM
            </h2>
            <p>
              Students often ask whether ANM or GNM is the better option. Both
              programmes are related to nursing, but their course structures and
              areas of focus are different.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-md overflow-hidden">
                <thead>
                  <tr className="bg-blue-900 text-white">
                    <th className="px-4 py-3 font-semibold">Point</th>
                    <th className="px-4 py-3 font-semibold">ANM</th>
                    <th className="px-4 py-3 font-semibold">GNM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">Full form</td>
                    <td className="px-4 py-2">
                      Auxiliary Nursing and Midwifery
                    </td>
                    <td className="px-4 py-2">General Nursing and Midwifery</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">Main focus</td>
                    <td className="px-4 py-2">
                      Basic, maternal, child and community healthcare
                    </td>
                    <td className="px-4 py-2">
                      Broader nursing and patient care
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">
                      Recognised duration in West Bengal
                    </td>
                    <td className="px-4 py-2">2 years</td>
                    <td className="px-4 py-2">3 years</td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      Entry qualification
                    </td>
                    <td className="px-4 py-2">
                      10+2 for the WBNC-listed programme
                    </td>
                    <td className="px-4 py-2">
                      10+2 for the WBNC-listed programme
                    </td>
                  </tr>
                  <tr className="bg-blue-100">
                    <td className="px-4 py-2 font-semibold">Learning areas</td>
                    <td className="px-4 py-2">
                      Community health, maternal care, child health and basic
                      nursing
                    </td>
                    <td className="px-4 py-2">
                      Nursing fundamentals, medical-surgical, community,
                      maternal and child health
                    </td>
                  </tr>
                  <tr className="bg-orange-100">
                    <td className="px-4 py-2 font-semibold">
                      Career direction
                    </td>
                    <td className="px-4 py-2">
                      Depends on the qualification and registration
                    </td>
                    <td className="px-4 py-2">
                      Depends on the qualification and registration
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Which Course Should You Choose?
            </h3>
            <p>
              The right course depends on your education, career plans and
              eligibility.
            </p>
            <p>
              If you are interested in maternal healthcare, child health and
              community-level healthcare, you may want to explore ANM.
            </p>
            <p>
              If you want to study a broader range of nursing subjects and
              pursue a recognised GNM qualification, you may want to explore
              GNM.
            </p>
            <p>
              Do not select a course only because it has a shorter duration or
              appears easier to complete. Check the qualification, recognition,
              admission rules and future career options before making a
              decision.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Admission Process for Nursing Training in Kolkata
            </h2>
            <p>
              The admission process depends on the course, the institute and the
              applicable regulatory requirements.
            </p>
            <p>
              For a recognised ANM or GNM programme in West Bengal, students
              should follow the current admission and counselling rules issued
              by the competent authorities.
            </p>
            <p>
              Before applying, students should complete the following steps:
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 1: Select Your Course
                </h3>
                <p>
                  Decide whether you want to study ANM or GNM. Understand the
                  difference between the two programmes before choosing.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 2: Check Your Eligibility
                </h3>
                <p>
                  Check your educational qualification, age, domicile, marks and
                  other requirements. Do not rely only on advertisements or
                  verbal promises.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 3: Verify the Institute and Course
                </h3>
                <p>
                  Ask for the institute&apos;s current approval or recognition
                  documents for the specific course and academic session.
                </p>
                <p className="mt-2">
                  Check the name of the awarding or examining authority. Also
                  confirm whether the course leads to eligibility for
                  registration with the relevant State Nursing Council.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 4: Understand the Admission Route
                </h3>
                <p>
                  Ask whether admission is through a common entrance examination
                  and counselling or through another officially permitted route.
                </p>
                <p className="mt-2">
                  For the West Bengal ANM(R) and GNM admission process, check
                  the latest notifications on the WBJEEB website.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 5: Submit the Required Documents
                </h3>
                <p>
                  Prepare your educational certificates, identity documents,
                  photographs and other documents listed in the official
                  admission notice.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 6: Confirm Fees and Payment Terms
                </h3>
                <p>
                  Request a written fee structure. Ask about tuition fees,
                  examination charges, practical training charges, registration
                  fees and any other applicable costs.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 7: Read the Admission Terms
                </h3>
                <p>
                  Before paying, read the admission form, refund policy, course
                  conditions and certificate details.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  Step 8: Keep Your Admission Records
                </h3>
                <p>
                  Keep copies of the admission receipt, fee receipt, course
                  details, written promises and other documents.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Documents Required for Nursing Course Admission
            </h2>
            <p>
              The exact document list depends on the course and admission
              authority.
            </p>
            <p>Students may be asked to provide:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Recent passport-size photographs.</li>
              <li>Class 10 marksheet and certificate.</li>
              <li>Class 12 marksheet and certificate.</li>
              <li>School leaving or transfer certificate, where applicable.</li>
              <li>Identity proof.</li>
              <li>Address or domicile certificate, where required.</li>
              <li>Caste or category certificate, where applicable.</li>
              <li>Medical fitness certificate, where required.</li>
              <li>
                Entrance examination admit card and rank card, where applicable.
              </li>
              <li>Other documents mentioned in the admission notification.</li>
            </ul>
            <p>
              <strong>For GTI&apos;s currently advertised ANM training:</strong>{" "}
              The existing course page lists six photographs, an attested copy
              of the last passed marksheet, the Madhyamik admit card and photo
              identity proof. Confirm the current document list with the
              admission office before submitting an application.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Entrance Examination and Counselling for ANM and GNM
            </h2>
            <p>
              Students planning to enter a recognised ANM(R) or GNM programme in
              West Bengal should understand the official admission route.
            </p>
            <p>
              The West Bengal Joint Entrance Examinations Board conducts the
              ANM(R) and GNM entrance examination for admission to participating
              institutions, subject to the rules for the relevant academic
              session.
            </p>
            <p>The process may include:</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Online application.</li>
              <li>Checking the eligibility requirements.</li>
              <li>Downloading the admit card.</li>
              <li>Appearing for the entrance examination.</li>
              <li>Checking the result and rank.</li>
              <li>Participating in counselling, where applicable.</li>
              <li>Document verification.</li>
              <li>Seat allotment and admission.</li>
            </ol>
            <p>
              The exact dates, eligibility rules, participating institutions and
              counselling process can change each year.
            </p>
            <p>
              Students should visit the official WBJEEB website for the latest
              information. Do not depend on old admission dates or previous-year
              rules.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Why Is Recognition Important in Nursing Education?
            </h2>
            <p>
              Recognition is one of the most important points to check before
              taking admission.
            </p>
            <p>
              A student may complete a healthcare-related training course and
              receive a certificate. However, that does not automatically mean
              the student has completed a recognised ANM or GNM nursing
              qualification.
            </p>
            <p>Before enrolling, ask these questions:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Is the specific ANM or GNM programme approved for the current
                academic session?
              </li>
              <li>Which authority has approved the course?</li>
              <li>
                Is the institute listed as an approved institution for that
                course?
              </li>
              <li>What is the approved student intake?</li>
              <li>Which body conducts the examination?</li>
              <li>What exact certificate or diploma will students receive?</li>
              <li>
                Does the qualification make the student eligible for nursing
                registration?
              </li>
              <li>
                What are the registration requirements after completing the
                programme?
              </li>
            </ul>
            <p>
              A valid answer should be supported by current documents, not only
              a website statement or verbal assurance.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Difference Between Institute Certification and Nursing Council
              Recognition
            </h3>
            <p>
              An institute may have quality certifications, training
              partnerships or affiliations. These may relate to the
              institute&apos;s management or a particular training programme.
            </p>
            <p>
              However, an ISO certificate, a skill-development partnership or a
              general training certificate should not be treated as automatic
              proof of approval for a regulated nursing qualification.
            </p>
            <p>
              Students must verify the specific course and its recognition
              separately.
            </p>
            <p>
              This step can help students and parents avoid confusion and make a
              better education decision.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Practical Training in Nursing
            </h2>
            <p>Practical learning is an important part of nursing education.</p>
            <p>
              Students need more than textbook knowledge to understand patient
              care. They must learn how to apply their knowledge responsibly
              under the supervision and guidance required by the applicable
              course.
            </p>
            <p>
              Depending on the approved curriculum, practical learning may
              cover:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Hand hygiene and personal cleanliness.</li>
              <li>Patient comfort and basic care.</li>
              <li>Measuring and recording vital signs.</li>
              <li>Patient communication.</li>
              <li>Maintaining a clean care environment.</li>
              <li>Infection prevention.</li>
              <li>Basic first aid principles.</li>
              <li>Patient observation and reporting.</li>
              <li>Maternal and child health-related learning.</li>
              <li>Community health activities.</li>
            </ul>
            <p>
              Students should ask the institute where practical training takes
              place, who supervises it, how many practical hours are required
              and whether the arrangements meet the applicable regulatory
              standards.
            </p>
            <p>
              <strong>Important:</strong> Clinical training must take place only
              through the facilities and arrangements permitted by the relevant
              authorities. Students should not assume that an institute has a
              hospital or clinical training partnership unless the institute
              provides evidence.
            </p>

            <h2 className="text-2xl text-blue-900 font-semibold mt-8">
              Special Modules for Skill Development:
            </h2>
            <p>
              We have included a special module on personality development and
              grooming sessions to enhance your overall growth and
              professionalism. These sessions focus on developing communication
              skills, building self-confidence, and presenting yourself
              effectively in a professional healthcare setting.
            </p>

            <p>
              Join{" "}
              <Link
                href="https://globaltechnicalinstitute.com/"
                className="text-blue-600 hover:underline font-semibold"
              >
                Global Technical Institute
              </Link>{" "}
              and embark on a fulfilling journey toward a rewarding career in
              patient care. Our comprehensive ANM course, recognized
              certifications, and dedicated faculty members ensure you receive
              the best education and training. Take the first step today by
              enrolling in our esteemed nursing training institute in{" "}
              <Link
                href="https://en.wikipedia.org/wiki/Kolkata"
                className="text-blue-600 hover:underline"
              >
                Kolkata
              </Link>
              .
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Skills Required to Become a Good Nurse
            </h2>
            <p>
              A nursing career requires both technical knowledge and personal
              qualities.
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  1. Communication
                </h3>
                <p>
                  Nurses need to communicate clearly with patients, families,
                  doctors and other healthcare professionals.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  2. Patience
                </h3>
                <p>
                  Patients may feel worried, uncomfortable or unwell. A nurse
                  should be able to respond calmly and respectfully.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  3. Observation
                </h3>
                <p>
                  Nursing professionals need to notice changes in a
                  patient&apos;s condition and report them through the proper
                  process.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  4. Responsibility
                </h3>
                <p>
                  Patient care requires attention to instructions, records,
                  hygiene and professional duties.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  5. Teamwork
                </h3>
                <p>
                  Healthcare services depend on cooperation between different
                  professionals. Nurses must work as part of a team.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  6. Time Management
                </h3>
                <p>
                  Nurses may need to support several patients and complete
                  different responsibilities during a shift.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  7. Empathy
                </h3>
                <p>
                  Understanding a patient&apos;s concerns can help create a more
                  supportive care environment.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  8. Discipline
                </h3>
                <p>
                  Healthcare settings require punctuality, cleanliness,
                  professional behaviour and respect for rules.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Career Opportunities After ANM and GNM
            </h2>
            <p>
              Nursing education can lead to different career pathways, depending
              on the qualification, registration and applicable recruitment
              rules.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Career Scope After ANM
            </h3>
            <p>
              After completing a recognised ANM programme and meeting the
              required registration conditions, graduates may explore suitable
              opportunities in areas such as:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Community health services.</li>
              <li>Maternal and child healthcare services.</li>
              <li>Primary healthcare settings.</li>
              <li>Public health programmes.</li>
              <li>Healthcare support services.</li>
              <li>
                Other roles permitted by the qualification and registration.
              </li>
            </ul>
            <p>
              The exact job title and eligibility depend on the employer and
              recruitment rules.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Career Scope After GNM
            </h3>
            <p>
              After completing a recognised GNM programme and meeting the
              required registration conditions, graduates may explore nursing
              opportunities in areas such as:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Hospitals.</li>
              <li>Nursing homes.</li>
              <li>Clinics.</li>
              <li>Community healthcare services.</li>
              <li>Medical and surgical care departments.</li>
              <li>Maternal and child healthcare services.</li>
              <li>Other eligible healthcare organisations.</li>
            </ul>
            <p>
              The available role depends on the employer&apos;s requirements,
              the candidate&apos;s registration and relevant experience.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Can ANM or GNM Graduates Work in Government Hospitals?
            </h3>
            <p>
              Government recruitment depends on the specific vacancy
              notification.
            </p>
            <p>
              Each recruitment notice may specify educational qualifications,
              registration, age limits, experience, domicile and other
              conditions.
            </p>
            <p>
              Completing a course does not guarantee a government job. Students
              should read the official recruitment notification before applying.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Can ANM or GNM Graduates Work in Private Hospitals?
            </h3>
            <p>
              Private hospitals and healthcare organisations may recruit
              candidates who meet their qualification and registration
              requirements.
            </p>
            <p>
              The exact eligibility depends on the job role and employer.
              Students should check whether their qualification and registration
              meet the requirements for the position.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Can Students Work Abroad After Nursing?
            </h3>
            <p>
              International nursing opportunities depend on the destination
              country&apos;s nursing regulator.
            </p>
            <p>
              Different countries may require specific qualifications,
              registration, language tests, professional experience and
              licensing examinations.
            </p>
            <p>
              Completing ANM or GNM in India does not automatically provide
              permission to work as a nurse in another country.
            </p>
            <p>
              Students who plan to work abroad should check the official
              requirements of the destination country before choosing a course.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Higher Education and Future Study Options
            </h2>
            <p>
              Students may want to continue their education after completing a
              nursing qualification.
            </p>
            <p>
              The next step depends on the course completed, registration status
              and admission requirements.
            </p>
            <p>
              For example, students with a recognised GNM qualification may be
              able to explore eligible higher nursing education pathways, such
              as Post Basic B.Sc. Nursing, subject to the relevant university
              and admission rules.
            </p>
            <p>
              Eligibility may include a recognised GNM qualification, nursing
              registration and other conditions. Students should check the
              latest admission notification before applying.
            </p>
            <p>
              Do not assume that every certificate or training course provides
              eligibility for higher nursing education.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              How to Choose the Best Nursing Training Institute in Kolkata
            </h2>
            <p>
              Choosing a nursing institute is an important decision. Students
              and parents should compare more than the course fee or location.
            </p>
            <p>Use the following checklist before taking admission.</p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  1. Verify Course Recognition
                </h3>
                <p>
                  Check whether the specific course is approved by the relevant
                  authority for the current academic session.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  2. Check the Awarding Body
                </h3>
                <p>
                  Understand which organisation will issue the final certificate
                  or diploma.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  3. Confirm Eligibility
                </h3>
                <p>
                  Ask for written eligibility details. Check whether the course
                  follows the official admission requirements.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  4. Understand the Course Duration
                </h3>
                <p>
                  Confirm the official course duration and whether practical
                  training or internship is included.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  5. Ask About the Syllabus
                </h3>
                <p>
                  Request the complete syllabus and understand the subjects
                  included in the programme.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  6. Check Practical Training Arrangements
                </h3>
                <p>
                  Ask where students complete practical or clinical training and
                  who supervises them.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  7. Understand the Examination Process
                </h3>
                <p>
                  Find out which body conducts the examination and how students
                  are assessed.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  8. Review the Faculty Details
                </h3>
                <p>
                  Ask about the qualifications and relevant experience of the
                  teaching staff.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  9. Ask About the Total Fees
                </h3>
                <p>
                  Get a written fee breakdown. Understand what is included and
                  what may be charged separately.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  10. Check Previous Student Information
                </h3>
                <p>
                  Ask for verifiable information about previous batches, course
                  completion and student outcomes.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  11. Read the Admission Agreement
                </h3>
                <p>
                  Check the refund policy, attendance rules, examination
                  conditions and other admission terms.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-blue-800">
                  12. Visit the Institute
                </h3>
                <p>
                  Whenever possible, visit the campus and speak with the
                  admission team before making a payment.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Certificates After ANM and GNM Training at Global Technical
              Institute
            </h2>
            <p>
              A certificate is an important part of a student&apos;s educational
              journey. Before enrolling, students and parents should understand
              which certificates are associated with the selected course and
              which organisation issues them.
            </p>
            <p>
              At Global Technical Institute, the certificate information for the
              advertised ANM and GNM programmes is outlined below.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              ANM Course – Certificate Details
            </h3>
            <p>
              Students enrolled in the advertised ANM programme are informed
              about the following certificates:
            </p>
            <div className="space-y-3">
              <div>
                <p className="font-bold">1. BSS Certificate</p>
                <p>
                  Certificate associated with BSS, which the institute describes
                  as promoted by the Government of India. Students should
                  confirm the exact certificate title and awarding details with
                  the admission office.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  2. ISO Certification – Global Technical Institute
                </p>
                <p>
                  Global Technical Institute holds an ISO certification. This
                  relates to the institute&apos;s certification status and
                  should not be confused with an individual student&apos;s
                  nursing qualification.
                </p>
              </div>
              <div>
                <p className="font-bold">
                  3. World Skill Council (WSC) Certification
                </p>
                <p>
                  Students are informed about certification from the World Skill
                  Council (WSC). The exact certificate title, assessment
                  requirements and issuing authority should be confirmed for the
                  current batch.
                </p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              GNM Course – Certificate Details
            </h3>
            <p>
              Students enrolled in the advertised GNM programme receive a GNM
              certificate as stated by the institute.
            </p>
            <p>
              Students should contact the admission office to confirm the exact
              certificate title, issuing authority, course completion
              requirements and applicable recognition or registration status.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Why Should Students Understand Their Certificates?
            </h3>
            <p>Before taking admission, students should know:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>The exact name of the certificate.</li>
              <li>Which organisation issues the certificate.</li>
              <li>The course and assessment requirements.</li>
              <li>
                Whether the certificate is a training certificate, diploma or
                regulated nursing qualification.
              </li>
              <li>
                Whether it provides eligibility for professional nursing
                registration.
              </li>
              <li>
                Whether it is accepted for the student&apos;s intended
                employment or further education.
              </li>
            </ul>
            <p>
              We encourage every student and parent to verify these details
              before admission so they can make an informed decision about their
              nursing education.
            </p>
            <p className="font-bold">
              For complete ANM and GNM certificate information, contact Global
              Technical Institute&apos;s admission team.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Placement Assistance for ANM and GNM Students in Kolkata
            </h2>
            <p>
              At Global Technical Institute, we understand that students want to
              build a successful career after completing their nursing training.
              Our focus is not limited to classroom learning. We also aim to
              guide students towards suitable career opportunities in the
              healthcare sector.
            </p>
            <p>
              We provide placement assistance and career guidance to help
              eligible students explore opportunities in healthcare
              organisations.
            </p>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Placement Support and Healthcare Opportunities
            </h3>
            <p>
              Students may receive guidance and placement-related assistance for
              exploring opportunities with healthcare organisations, including{" "}
              <strong>Supernova Care Home, Kolkata</strong>, subject to
              eligibility, vacancies and the organisation&apos;s recruitment
              requirements.
            </p>
            <p>Our career support may include:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Guidance about available healthcare job opportunities.</li>
              <li>Assistance with interview preparation.</li>
              <li>Resume and application guidance.</li>
              <li>Communication and personality development.</li>
              <li>
                Information about healthcare organisations and suitable job
                roles.
              </li>
              <li>
                Guidance on professional conduct and workplace responsibilities.
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Where Can Nursing Students Explore Career Opportunities?
            </h3>
            <p>
              Depending on their completed qualification, registration and
              employer requirements, eligible students may explore opportunities
              in:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Hospitals and nursing homes.</li>
              <li>Private healthcare organisations.</li>
              <li>Care homes.</li>
              <li>Patient care facilities.</li>
              <li>Community healthcare services.</li>
              <li>Other suitable healthcare settings.</li>
            </ul>

            <h3 className="text-xl font-semibold text-blue-800 pt-2">
              Our Commitment to Student Career Development
            </h3>
            <p>
              We want students to understand the professional expectations of
              the healthcare sector before entering the workplace. Our career
              guidance is intended to help students develop confidence,
              communication skills and an understanding of their
              responsibilities.
            </p>
            <p>
              <strong>Important:</strong> Placement assistance does not mean
              guaranteed employment. Final recruitment depends on the
              student&apos;s qualification, eligibility, interview performance,
              vacancies and employer selection criteria.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Why Consider Global Technical Institute?
            </h2>
            <p>
              When selecting a training institute, students should look for
              clear course information, proper admission guidance and
              transparent communication.
            </p>
            <p>
              At Global Technical Institute, students can contact the admission
              team to understand the available ANM and GNM training options.
            </p>
            <p>
              Before taking admission, we encourage students and parents to
              discuss:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Course name and duration.</li>
              <li>Eligibility requirements.</li>
              <li>Current batch availability.</li>
              <li>Course syllabus.</li>
              <li>Practical learning arrangements.</li>
              <li>Awarding body and certificate details.</li>
              <li>Examination process.</li>
              <li>Total course fees.</li>
              <li>Applicable recognition and registration requirements.</li>
            </ul>
            <p>
              Our aim is to help students understand the course before they make
              an admission decision.
            </p>
            <p className="font-bold">
              Please contact our team for the latest course-specific details and
              supporting documents.
            </p>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Frequently Asked Questions About Nursing Training in Kolkata
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold">
                  1. Which nursing courses are available at Global Technical
                  Institute?
                </h3>
                <p>
                  Global Technical Institute provides ANM and GNM nursing
                  training options. Contact the institute to confirm current
                  batch availability, course structure and certification
                  details.
                </p>
              </div>
              <div>
                <h3 className="font-bold">2. What is the full form of ANM?</h3>
                <p>
                  ANM stands for Auxiliary Nursing and Midwifery. It is a
                  nursing-related programme focused on basic healthcare,
                  maternal health, child health and community health.
                </p>
              </div>
              <div>
                <h3 className="font-bold">3. What is the full form of GNM?</h3>
                <p>
                  GNM stands for General Nursing and Midwifery. It is a nursing
                  diploma programme covering different areas of nursing and
                  patient care.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  4. What is the duration of the ANM course in West Bengal?
                </h3>
                <p>
                  The West Bengal Nursing Council lists the recognised ANM
                  (Revised) programme as a two-year course.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  5. What is the duration of the GNM course in West Bengal?
                </h3>
                <p>
                  The West Bengal Nursing Council lists the recognised GNM
                  programme as a three-year course.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  6. What is the minimum qualification for ANM nursing?
                </h3>
                <p>
                  For the recognised ANM(R) programme listed by the West Bengal
                  Nursing Council, the entry qualification is 10+2. Always check
                  the latest official admission rules and the specific
                  programme&apos;s eligibility.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  7. What is the minimum qualification for GNM nursing?
                </h3>
                <p>
                  The recognised GNM programme listed by the West Bengal Nursing
                  Council has a 10+2 entry qualification. Additional admission
                  conditions may apply.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  8. Can I join nursing after Class 10?
                </h3>
                <p>
                  Some healthcare-related training programmes may accept
                  students after Class 10. However, students should not confuse
                  those programmes with recognised ANM or GNM nursing
                  qualifications. Check the exact qualification and awarding
                  body before enrolling.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  9. Can male students apply for GNM?
                </h3>
                <p>
                  The WBJEEB 2026 admission bulletin permits both female and
                  male candidates for GNM, subject to the applicable eligibility
                  and admission conditions. Students should check the latest
                  year&apos;s rules.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  10. Can male students apply for ANM in West Bengal?
                </h3>
                <p>
                  The WBJEEB 2026 admission bulletin specifies female candidates
                  for ANM(R). Always check the current admission notification
                  before applying.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  11. Is an entrance examination required for ANM and GNM
                  admission?
                </h3>
                <p>
                  For the regular West Bengal ANM(R) and GNM admission route,
                  WBJEEB conducts a common entrance examination and the
                  admission process follows the applicable rules. Check the
                  current official notification for details.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  12. What documents are required for nursing admission?
                </h3>
                <p>
                  Commonly required documents may include educational
                  marksheets, certificates, photographs, identity proof,
                  domicile documents, medical fitness documents and entrance
                  examination records. The exact list depends on the course and
                  admission authority.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  13. What subjects are taught in ANM?
                </h3>
                <p>
                  ANM learning areas may include community health, maternal
                  healthcare, child healthcare, nutrition, nursing fundamentals,
                  hygiene and infection prevention.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  14. What subjects are taught in GNM?
                </h3>
                <p>
                  GNM learning areas may include anatomy and physiology, nursing
                  foundations, medical-surgical nursing, community health,
                  maternal healthcare, child health and mental health nursing.
                </p>
              </div>
              <div>
                <h3 className="font-bold">15. Which is better, ANM or GNM?</h3>
                <p>
                  Both courses have different learning objectives. ANM focuses
                  more on basic, maternal, child and community healthcare. GNM
                  covers a broader range of nursing subjects. The right choice
                  depends on your eligibility and career plans.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  16. Can I work in a hospital after completing GNM?
                </h3>
                <p>
                  Graduates of a recognised GNM programme may apply for eligible
                  nursing roles after meeting the applicable registration and
                  employer requirements.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  17. Can I get a government job after ANM or GNM?
                </h3>
                <p>
                  You may apply for government vacancies if you meet the
                  qualification, registration, age and other conditions listed
                  in the recruitment notification. No course can guarantee a
                  government job.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  18. Is practical training important in nursing?
                </h3>
                <p>
                  Yes. Practical learning helps students understand patient
                  care, hygiene, communication, safety and professional
                  responsibilities. Students should confirm the practical
                  training arrangements before admission.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  19. Can I study further after GNM?
                </h3>
                <p>
                  Eligible GNM graduates may explore higher nursing education
                  options such as Post Basic B.Sc. Nursing, subject to the
                  required qualification, registration and admission rules.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  20. Does completing a nursing course guarantee a job?
                </h3>
                <p>
                  No. Employment depends on the student&apos;s qualification,
                  registration, skills, experience and the employer&apos;s
                  recruitment requirements.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  21. How do I verify whether a nursing institute is recognised?
                </h3>
                <p>
                  Check the relevant official nursing council records and
                  approval documents for the exact institute, course, campus,
                  intake and academic session. Do not rely only on a general
                  certificate or advertisement.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  22. What should I ask before paying nursing course fees?
                </h3>
                <p>
                  Ask for the written fee structure, course duration, syllabus,
                  awarding body, recognition documents, practical training
                  arrangements, examination details and refund policy.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  23. Where is Global Technical Institute located?
                </h3>
                <p>
                  Global Technical Institute is located at 17A, Haramohan Ghosh
                  Lane, Beliaghata, Kolkata – 700085, near Surah Kanya
                  Vidyalaya.
                </p>
              </div>
              <div>
                <h3 className="font-bold">
                  24. How can I enquire about ANM and GNM admission at Global
                  Technical Institute?
                </h3>
                <p>
                  You can contact Global Technical Institute by phone or email
                  to ask about current batches, eligibility, course details,
                  fees and admission requirements.
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-blue-900 pt-4">
              Start Your Nursing Education Journey with the Right Information
            </h2>
            <p>
              A career in nursing begins with the right education and a clear
              understanding of professional responsibilities.
            </p>
            <p>
              Before choosing ANM or GNM, understand the course structure,
              eligibility, duration, recognition and future opportunities.
              Students and parents should always verify the exact qualification
              and admission conditions.
            </p>
            <p>
              If you are searching for{" "}
              <strong>Nursing Training in Kolkata</strong>, contact Global
              Technical Institute to discuss the available ANM and GNM training
              options.
            </p>
            <p>
              <strong>Name:</strong> Global Technical Institute – Nursing
              Training Institute in Kolkata
              <br />
              <strong>Address:</strong> 17A, Hara Mohan Ghosh Ln, Phoolbagan,
              Beleghata, Kolkata, West Bengal – 700085
              <br />
              <strong>Phone:</strong> 092315 51285
              <br />
              <strong>Map:</strong>
              <div className="relative w-full h-56 sm:h-64 md:h-72 rounded-xl overflow-hidden border border-white/15 bg-neutral-900">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.206615792047!2d88.38622319999999!3d22.5713744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02776a11d91483%3A0xe22658e58835d240!2sGlobal%20Technical%20Institute%20-%20Nursing%20Training%20Institute%20in%20Kolkata!5e0!3m2!1sen!2sin!4v1796369070832!5m2!1sen!2sin%22"
                  width="100%"
                  height="100%"
                  // style="border:0;"
                  // allowfullscreen
                  loading="lazy"
                  // referrerpolicy="strict-origin-when-cross-origin"
                />
              </div>
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTopButton />
    </>
  );
}

export default Page;
