const education = [
  {
    id: 1,
    degree: "BSc in Computer Science and Information Technology (BSc CSIT)",
    institution: "Birat Kshitiz College",
    university: "Tribhuvan University",
    years: "2024 - 2028 (expected)",
    note: "Currently in the 5th semester.",
  },
  {
    id: 2,
    degree: "Higher Secondary Education (+2), Technical Stream",
    institution: "Shree Pokhariya Secondary School",
    university: "",
    years: "",
    note: "",
  },
];

const courses = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Artificial Intelligence",
  "Operating Systems",
  "Computer Networks",
];

const card =
  "bg-white p-6 rounded-lg shadow-md border-l-4 border-transparent transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-red-600 active:-translate-y-1 active:shadow-xl active:border-red-600";

const Education = () => (
  <section
    id="education"
    className="px-6 md:px-12 lg:px-[100px] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 py-16 md:py-20"
  >
    <p className="text-center text-4xl md:text-6xl font-semibold text-gray-800 mb-12">
      Education
    </p>

    <div className="max-w-3xl mx-auto space-y-6">
      {education.map((item) => (
        <div key={item.id} className={card}>
          <h3 className="text-xl font-semibold text-gray-800">{item.degree}</h3>
          <p className="text-gray-700 mt-1">{item.institution}</p>
          {item.university && (
            <p className="text-gray-600 text-sm">{item.university}</p>
          )}
          {item.years && (
            <p className="text-red-600 text-sm font-medium mt-2">{item.years}</p>
          )}
          {item.note && (
            <p className="text-gray-600 text-sm mt-2">{item.note}</p>
          )}
        </div>
      ))}

      <div className={card}>
        <h3 className="text-xl font-semibold text-gray-800 mb-3">
          Relevant Courses
        </h3>
        <div className="flex flex-wrap gap-2">
          {courses.map((course) => (
            <span
              key={course}
              className="bg-gray-200 text-gray-700 text-xs font-medium px-3 py-1 rounded-full"
            >
              {course}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Education;