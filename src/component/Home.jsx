import { useEffect, useState } from "react";

const phrases = [
  "an interactive Web Developer",
  "a BSc CSIT student",
  "a Python and Django learner",
];

const Typewriter = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[index];
    let delay = deleting ? 40 : 80;
    if (!deleting && text === full) delay = 1500;

    const timer = setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setIndex((index + 1) % phrases.length);
        return;
      }
      setText(
        deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return (
    <span>
      {text}
      <span className="typing-cursor">|</span>
    </span>
  );
};

const Home = () => (
  <main
    id="home"
    className="px-6 md:px-12 lg:px-[100px] bg-gradient-to-r from-gray-200 via-gray-300 to-gray-400 flex flex-col items-center justify-center gap-10 md:gap-16 md:flex-row min-h-[85vh] py-12 md:py-16"
  >
    <div className="space-y-5 text-center md:text-left">
      <p>
        <span className="text-4xl md:text-5xl text-gray-800 font-medium">
          Hey, This is
        </span>
        <br />
        <span className="text-5xl md:text-6xl text-gray-800 font-bold">
          Prajita <span className="text-red-600">Bh</span>attarai
        </span>
      </p>

      <p className="text-xl md:text-2xl text-gray-700 font-light min-h-[2rem]">
        <Typewriter />
      </p>

      <div>
        <a
          href="#connect"
          className="inline-block bg-black text-white px-7 py-3 rounded-full font-medium hover:bg-red-600 transition-colors duration-200"
        >
          Let&apos;s Talk
        </a>
      </div>

      <div className="flex justify-center md:justify-start space-x-5 pt-3 text-gray-600 text-2xl">
        <a
          href="https://github.com/Praj1ta"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-black"
        >
          <i className="fa-brands fa-github"></i>
        </a>
        <a
          href="https://www.linkedin.com/in/prajita-bhattarai-08b000321/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-blue-600"
        >
          <i className="fa-brands fa-linkedin"></i>
        </a>
        <a
          href="mailto:prajubhattarai2@gmail.com"
          aria-label="Email"
          className="hover:text-red-500"
        >
          <i className="fa-solid fa-envelope"></i>
        </a>
      </div>
    </div>

    <div className="flex flex-col items-center">
      <div className="float-slow">
        <img
          className="rounded-full object-cover w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 shadow-lg hover:scale-105 transition-transform duration-300"
          src="/girlimge.png"
          alt="Prajita Bhattarai"
        />
      </div>

      <p className="max-w-md text-center text-gray-700 text-sm mt-6 px-6">
        “Hi! I’m Prajita Bhattarai, a budding front-end developer passionate
        about building interactive and user-friendly web interfaces.”
      </p>
    </div>
  </main>
);

export default Home;