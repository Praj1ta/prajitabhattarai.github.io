const testimonials = [
  {
    id: 1,
    quote: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "jane doe",
    role: "abc ",
  },
  {
    id: 2,
    quote: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "jhon doe",
    role: "xyz",
  },
];

const Testimonials = () => {
  if (testimonials.length === 0) return null;

  return (
    <section
      id="feedback"
      className="px-6 md:px-12 lg:px-[100px] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 py-16 md:py-20"
    >
      <p className="text-center text-4xl md:text-6xl font-semibold text-gray-800 mb-12">
        Feedback
      </p>

      <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-6 rounded-lg shadow-md border-l-4 border-transparent transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-red-600 active:-translate-y-1 active:shadow-xl active:border-red-600 w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex flex-col"
          >
            <i className="fa-solid fa-quote-left text-red-600 text-2xl mb-3"></i>
            <p className="text-gray-700 italic flex-1">{t.quote}</p>

            <div className="flex items-center gap-3 mt-5">
              <div className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center font-semibold">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-800">{t.name}</p>
                <p className="text-gray-500 text-sm">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;