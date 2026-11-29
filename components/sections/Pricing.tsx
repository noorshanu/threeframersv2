import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/CheckIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { pricingSection } from "@/lib/content";

export function Pricing() {
  const { studioIntro, plans, trial, alsoAvailable } = pricingSection;

  return (
    <section id="section_process" className="py-16 md:py-24">
      <div className="padding-global">
        <div className="container-large">
          <div className="mb-12 max-w-3xl">
            <SectionHeader
              title={pricingSection.title}
              highlight={pricingSection.titleHighlight}
            />
            <p className="mt-4 text-lg text-grey-2">
              {pricingSection.description}
            </p>
          </div>

          <div
            data-card-reveal
            className="mb-10 rounded-xl border border-border bg-gradient-to-b from-surface-elevated to-background p-6 md:p-8"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
              <Image
                src={studioIntro.frameImage}
                alt=""
                width={160}
                height={100}
                className="h-14 w-auto shrink-0 object-contain md:h-16"
              />
              <div>
                <h3 className="font-heading text-xl font-semibold md:text-2xl">
                  {studioIntro.name}
                </h3>
                <p className="mt-2 text-base font-medium leading-snug">
                  {studioIntro.tagline}
                </p>
                <p className="mt-2 text-sm text-grey-2 md:text-base">
                  {studioIntro.description}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                data-card-reveal
                className="rounded-xl bg-gradient-to-br from-neutral-dark to-background p-[1.5px]"
              >
                <div className="flex h-full flex-col rounded-[0.7rem] bg-gradient-to-br from-surface-elevated to-background p-8">
                  <div className="mb-4 flex justify-center">
                    <Image
                      src={plan.frameImage}
                      alt=""
                      width={160}
                      height={100}
                      className="h-14 w-auto object-contain md:h-16"
                    />
                  </div>

                  <div>
                    {"badge" in plan && plan.badge ? (
                      <span className="mb-3 inline-block rounded-md bg-accent-green/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-accent-green">
                        {plan.badge}
                      </span>
                    ) : null}
                    <h3 className="font-heading text-xl font-semibold">
                      {plan.name}
                    </h3>
                    <p className="mt-2 text-base font-medium leading-snug text-foreground">
                      {plan.tagline}
                    </p>
                    <p className="mt-3 text-sm text-grey-2">{plan.description}</p>
                  </div>

                  <ul className="mt-8 flex flex-1 flex-col gap-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckIcon />
                        <span className="text-sm md:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex justify-center">
                    <Button
                      bookCallPlacement={`pricing-${plan.name.toLowerCase()}`}
                      external
                      className="w-full max-w-xs"
                    >
                      Apply
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            data-card-reveal
            className="mt-10 rounded-xl border border-accent/40 bg-accent/5 p-8 text-center md:p-10"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-accent">
              {trial.title}
            </p>
            <p className="mt-2 font-heading text-4xl font-semibold md:text-5xl">
              {trial.price}
            </p>
            <p className="mx-auto mt-4 max-w-lg text-base text-grey-2 md:text-lg">
              {trial.description}
            </p>
            <div className="mt-8 flex justify-center">
              <Button bookCallPlacement="pricing-trial" external>
                {trial.ctaLabel}
              </Button>
            </div>
          </div>

          <aside
            data-card-reveal
            className="mt-12 rounded-lg border border-dashed border-border bg-surface-elevated/50 p-6 md:p-8"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-grey-2">
              Also available
            </p>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
              <Image
                src={alsoAvailable.frameImage}
                alt=""
                width={120}
                height={80}
                className="h-10 w-auto object-contain opacity-90"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-lg font-semibold">
                  {alsoAvailable.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {alsoAvailable.tagline}
                </p>
                <p className="mt-2 text-sm text-grey-2">
                  {alsoAvailable.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {alsoAvailable.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-grey-2"
                    >
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}