import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Economics",
  robots: { index: false, follow: false },
};

export default function EconomicsPrivatePage() {
  return (
    <article className="shell py-16 md:py-24 max-w-3xl">
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-anthracite">Economics</h1>
      <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
        These are illustrative ranges from comparable ultra-premium mixes, not a bespoke forecast for your books. Once
        there is commercial alignment, counsel and finance get spreadsheet models under NDA.
      </p>

      <div className="mt-14 border border-line bg-bone/30">
        <table className="w-full text-left font-sans text-sm text-stone">
          <caption className="sr-only">Directional unit economics</caption>
          <thead>
            <tr className="border-b border-line text-anthracite text-xs uppercase tracking-wide">
              <th className="p-4 font-medium">Dimension</th>
              <th className="p-4 font-medium">Baseline</th>
              <th className="p-4 font-medium">With orchestration</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <td className="p-4">Paid CAC per new UHNW client</td>
              <td className="p-4">€2,000–€5,000</td>
              <td className="p-4">€400–€700 marginal via gift paths</td>
            </tr>
            <tr className="border-b border-line">
              <td className="p-4">Repeat rate (24 months)</td>
              <td className="p-4">30–40%</td>
              <td className="p-4">55–70% directional</td>
            </tr>
            <tr className="border-b border-line">
              <td className="p-4">ARPU per stay</td>
              <td className="p-4">Baseline</td>
              <td className="p-4">+15–25% via contextual adjacent services</td>
            </tr>
            <tr>
              <td className="p-4">Silent period (months)</td>
              <td className="p-4">9–14</td>
              <td className="p-4">3–5</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-10 font-sans text-stone text-sm leading-relaxed">
        Gift-economy perceived value typically lands between two and five thousand euros of guest-facing value at four to
        seven hundred euros of marginal operator cost, depending on region and labor mix. Sensitivity tables cover
        attach ceilings so margin expansion does not trade off luxury frame.
      </p>
    </article>
  );
}
