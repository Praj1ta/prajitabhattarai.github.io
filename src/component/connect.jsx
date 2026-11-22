import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

const FORM_URL = "https://formspree.io/f/xqpqlrly";

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");

    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        setStatus("sent");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setStatus("idle"), 10000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const buttonLabel = {
    idle: "Send Message",
    sending: "Sending...",
    sent: "Sent \u2713",
    error: "Send Message",
  }[status];

  const buttonStyle =
    status === "sent"
      ? "bg-green-600 text-white cursor-default"
      : "bg-red-600 text-white hover:bg-red-700";

  const inputStyle =
    "bg-white/95 text-gray-800 placeholder-gray-500 border border-transparent rounded-md w-full px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-500";

  return (
    <section
      id="connect"
      className="px-6 md:px-12 lg:px-[100px] bg-gradient-to-br from-gray-500 via-gray-700 to-gray-900 text-white py-16 md:py-20"
    >
      <h1 className="text-center text-4xl md:text-6xl font-semibold mb-12">
        Get in touch
      </h1>

      <div className="flex flex-col md:flex-row justify-center items-start gap-10 md:gap-16 max-w-5xl mx-auto">
        <div className="md:w-1/2 w-full">
          <form onSubmit={handleSubmit}>
            <input
              className={`${inputStyle} h-12`}
              type="text"
              name="name"
              placeholder="Name"
              required
            />
            <input
              className={`${inputStyle} h-12`}
              type="email"
              name="email"
              placeholder="Email address"
              required
            />
            <textarea
              rows={6}
              className={inputStyle}
              name="message"
              placeholder="Message"
              required
            />

            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className={`${buttonStyle} px-6 py-2 rounded-full font-medium transition-colors duration-200 disabled:opacity-90`}
            >
              {buttonLabel}
            </button>

            {status === "sent" && (
              <p role="status" className="mt-4 text-green-400 font-medium">
                Your message has been sent successfully.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-4 text-red-400 font-medium">
                Something went wrong. Please try again, or email me directly.
              </p>
            )}
          </form>
        </div>

        <div className="md:w-1/2 w-full space-y-6 md:pt-2">
          <div className="flex items-center gap-4">
            <FontAwesomeIcon
              icon={faEnvelope}
              className="text-white bg-red-600 p-3 rounded-full text-xl"
            />
            <div>
              <p className="font-semibold text-gray-200">Email</p>
              <a
                href="mailto:prajubhattarai2@gmail.com"
                className="text-gray-300 hover:text-white hover:underline"
              >
                prajubhattarai2@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <FontAwesomeIcon
              icon={faLocationDot}
              className="text-white bg-red-600 p-3 rounded-full text-xl"
            />
            <div>
              <p className="font-semibold text-gray-200">Address</p>
              <p className="text-gray-300">Biratnagar, Morang</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;