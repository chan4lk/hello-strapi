import { HomepageData } from "../lib/types";

export default function Hero({ data }: { data: HomepageData }) {
  return (
    <section className="flex flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-blue-600 to-indigo-700 text-white px-6 text-center">
      <h1 className="text-5xl font-bold mb-4">{data.heroTitle}</h1>
      <p className="text-xl text-blue-100 mb-8 max-w-2xl">
        {data.heroSubtitle}
      </p>
      <a
        href={data.heroButtonLink}
        className="bg-white text-blue-700 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
      >
        {data.heroButtonText}
      </a>
    </section>
  );
}
