import { FooterData } from "../lib/types";

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="py-8 px-6 bg-gray-900 text-gray-400 text-center text-sm">
      <p>{data.text}</p>
    </footer>
  );
}
