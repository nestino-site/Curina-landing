import { Reveal } from "@/components/Reveal";
import { EditorialImage } from "@/components/EditorialImage";
import { FlowRibbon } from "@/components/editorial/FlowRibbon";
import { SectionShell } from "@/components/ui/SectionShell";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

export function HomeSystemPreview() {
  return (
    <SectionShell
      id="system"
      sectionNumber="03"
      kicker={<Kicker>The engine</Kicker>}
      meta="From capture to delivery in one loop."
    >
      <Reveal>
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-anthracite leading-tight">
          A living taste graph, not a CRM row.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <p className="mt-8 curina-prose-tight max-w-xl">
          Fragments come in as voice notes, concierge threads, time spent on places they never booked, hard rejections
          weighted like strong likes. Models pull structure and suggest triggers. Owners of the relationship approve and
          send in their own voice. What happens next loops back in and tightens cadence.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10 lg:items-start">
        <Reveal delay={0.08}>
          <ul className="space-y-3 curina-prose-tight list-none border-l border-line pl-5 max-w-xl">
            <li>
              <span className="text-anthracite font-medium">Capture.</span> Whisper box: one tap, one sentence, any role.
              No forms.
            </li>
            <li>
              <span className="text-anthracite font-medium">Model.</span> Taste vectors, rejection half-lives, companion
              modes, drift detection.
            </li>
            <li>
              <span className="text-anthracite font-medium">Orchestrate.</span> Cadence governor, sensitivity gate,
              architectural fit, staff voice adapter.
            </li>
            <li>
              <span className="text-anthracite font-medium">Deliver.</span> Private channels only. Human sends.
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="py-6 lg:py-0 lg:pl-4 border-y border-line lg:border-y-0 lg:border-l lg:border-line">
            <FlowRibbon annotated />
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.12}>
        <div className="curina-example-card p-6 md:p-8 mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10 lg:items-center">
          <div>
            <p className="kicker">System example</p>
            <h3 className="font-display text-xl text-anthracite mt-2">Sensory thread</h3>
            <p className="mt-4 curina-prose-tight text-sm">
              At breakfast she said, almost to herself, how a taste on her plate had pulled her back to summers she
              thought she had forgotten. The table moved on; the moment stayed small and true.
            </p>
            <p className="mt-3 curina-prose-tight text-sm">
              Months later, something modest arrives: fruit she had described in that same light, a line in ink she would
              swear was written by someone who had been there. No pitch, no logo, no reason to feel sold to. Only the odd
              warmth of being remembered without having asked to be.
            </p>
          </div>
          <EditorialImage
            src="/editorial/tropical-fruits-chef-kitchen.png"
            alt="Kitchen still life with fruit in soft light, a sensory memory carried forward without brand noise."
            aspectClass="aspect-[4/3]"
          />
        </div>
      </Reveal>
      <Reveal delay={0.14}>
        <div className="mt-10 sm:mt-12 curina-measure">
          <div className="pt-8 border-t border-line">
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" href="/system" className="!whitespace-normal justify-start text-left">
                The full system architecture
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
