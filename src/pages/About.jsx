import { Link } from "react-router-dom";

const values = [
  {
    title: "Simple & Accessible",
    description:
      "Designed so anyone can find what they are looking for quickly without clutter or confusion.",
  },
  {
    title: "Fast & Responsive",
    description:
      "Built to look sharp and work smoothly across mobile phones, tablets, and large screens.",
  },
  {
    title: "Focused Experience",
    description:
      "Every section is crafted to stay clear, organized, and easy to explore at your own pace.",
  },
];

function About() {
  return (
    <section className="min-h-screen cursor-default bg-black text-zinc-100 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="border-b border-zinc-800 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block rounded-full bg-zinc-900 border border-zinc-800 px-3.5 py-1 text-xs font-medium text-emerald-400">
              About Us
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              About Our Platform
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Welcome to our website. Our goal is to provide a clean, reliable,
              and easy-to-use space where visitors can explore information,
              discover useful content, and stay connected.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/"
              className="inline-block rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-5 py-2.5 text-sm transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Mission Box */}
        <div className="rounded-2xl bg-zinc-950 border border-zinc-800/90 p-6 sm:p-8 space-y-3">
          <h2 className="text-xl sm:text-2xl font-semibold text-white">
            Our Mission
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            We focus on clarity, speed, and everyday usability. Whether you are
            visiting for a quick look or spending time exploring everything on
            the site, we aim to keep the experience smooth and distraction-free.
          </p>
        </div>

        {/* Core Values */}
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-5">
            What We Care About
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-emerald-500/40 p-6 transition-colors"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
