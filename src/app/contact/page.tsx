import { MapPin } from 'lucide-react';
import { portfolio } from '@/data';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PageHeader } from '@/components/layout/page-header';
import { ContactForm } from '@/components/sections/contact-form';
import { CopyButton } from '@/components/ui/copy-button';
import { AvailabilityPill } from '@/components/ui/availability-pill';
import { SocialByName } from '@/components/ui/icons';
import { JsonLd } from '@/components/ui/json-ld';

export const metadata = buildMetadata({
  title: 'Contact',
  path: '/contact',
  description:
    'Contact Mohit Barse about AI Engineer, Applied AI and Forward Deployed Engineer roles, applied AI projects or research collaboration.',
});

const { profile, contact, social } = portfolio;
const profiles = social.filter((entry) => entry.icon === 'github' || entry.icon === 'linkedin');

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: 'Contact', href: '/contact' }])} />

      <PageHeader
        title={contact.heading}
        description={contact.subheading}
        breadcrumbs={[{ name: 'Contact', href: '/contact' }]}
      />

      <div className="container-page pt-12 pb-4">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
          <section aria-labelledby="form-heading" className="card-surface self-start p-6 sm:p-9">
            <h2 id="form-heading" className="text-xl font-semibold text-ink">
              Send a message
            </h2>
            <p className="mt-2 text-[0.9375rem] text-muted">
              All fields are required. Your message goes straight to my inbox; nothing is stored on
              this site.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </section>

          <aside aria-label="Contact details" className="space-y-6">
            <div className="card-surface p-6">
              <AvailabilityPill />

              <dl className="mt-5 divide-y divide-line border-t border-line">
                <div className="py-4">
                  <dt className="text-[0.8125rem] text-subtle">Email</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-[0.9375rem] break-all text-ink hover:text-brand-accent"
                    >
                      {profile.email}
                    </a>
                    <CopyButton value={profile.email} label="Copy email" className="mt-3" />
                  </dd>
                </div>

                {profiles.map((entry) => (
                  <div key={entry.name} className="py-4">
                    <dt className="text-[0.8125rem] text-subtle">{entry.name}</dt>
                    <dd className="mt-1">
                      <a
                        href={entry.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[0.9375rem] text-ink hover:text-brand-accent"
                      >
                        <SocialByName name={entry.icon} className="size-4 text-muted" />
                        {entry.handle}
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                ))}

                <div className="py-4">
                  <dt className="text-[0.8125rem] text-subtle">Location</dt>
                  <dd className="mt-1 inline-flex items-center gap-2 text-[0.9375rem] text-ink">
                    <MapPin className="size-4 text-violet" aria-hidden />
                    {profile.location}
                  </dd>
                  <dd className="mt-1 text-[0.8125rem] text-subtle">{profile.timezone}</dd>
                </div>
              </dl>
            </div>

            <div className="card-surface p-6">
              <h2 className="text-[0.9375rem] font-semibold text-ink">Good reasons to write</h2>
              <ul className="mt-4 space-y-2">
                {contact.topics.map((topic) => (
                  <li key={topic} className="flex gap-3 text-[0.9375rem] text-muted">
                    <span
                      aria-hidden
                      className="mt-[0.6rem] size-1 shrink-0 rounded-full bg-brand"
                    />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
