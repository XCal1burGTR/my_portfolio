import { Component, Suspense, type ReactNode } from 'react';
import {
  ThemeProvider, ThemeToggle, Navbar, Button, Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter,
  Badge, Chip, Avatar, StatCard, Heading, Text, Link, Divider,
} from './ui';
import { profile, stats, experience, skills, projects, education, certifications } from './data';

const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`;
const mailtoUrl = `mailto:${profile.email}`;
const NAV = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

/** The library's Button renders a <button> only, so link-style buttons navigate in a click handler. */
function LinkButton({ href, download, external, ...rest }: { href: string; download?: boolean; external?: boolean; [k: string]: unknown }) {
  const go = () => {
    if (download) {
      const a = document.createElement('a');
      a.href = href;
      a.download = '';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
  };
  return <Button {...rest} onClick={go} />;
}

class RemoteBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="pf-fallback">
        <h1>{profile.name}</h1>
        <p>{profile.role}. The interface library could not be loaded, so here are the essentials.</p>
        <p><a href={resumeUrl}>Download resume (PDF)</a> · <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.github}>GitHub</a></p>
      </div>
    );
  }
}

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} className="pf-section" aria-labelledby={`${id}-h`}>
      <div className="pf-section-head">
        <Heading level={2} size="xl" id={`${id}-h`}>{title}</Heading>
        {lead && <Text tone="muted" measure>{lead}</Text>}
      </div>
      {children}
    </section>
  );
}

function Page() {
  return (
    <ThemeProvider page defaultMode="dark" defaultAccent="teal" defaultGlass storageKey="portfolio-theme">
      <div className="pf-backdrop" aria-hidden="true"><span /><span /><span /></div>
      <a className="pf-skip" href="#main">Skip to content</a>
      <Navbar
        sticky
        brand={<a href="#top" className="pf-brand">Krisnananda<span>.dev</span></a>}
        links={NAV}
        actions={
          <div className="pf-actions">
            <ThemeToggle />
            <LinkButton href={resumeUrl} download size="sm">Resume</LinkButton>
          </div>
        }
      />
      <main id="main" className="pf-wrap">
        <header id="top" className="pf-hero">
          <Avatar name={profile.shortName} size="xl" />
          <Badge dot status="success">Open to opportunities</Badge>
          <Heading level={1} size="2xl">{profile.name}</Heading>
          <Text size="xl" tone="accent" weight="semibold">{profile.role} · {profile.location}</Text>
          <Text size="lg" tone="muted" measure>{profile.tagline}</Text>
          <div className="pf-cta">
            <LinkButton href={resumeUrl} download size="lg">Download resume</LinkButton>
            <LinkButton href={mailtoUrl} size="lg" variant="outline">Contact me</LinkButton>
            <LinkButton href={profile.linkedin} external size="lg" variant="ghost">LinkedIn</LinkButton>
            <LinkButton href={profile.github} external size="lg" variant="ghost">GitHub</LinkButton>
          </div>
        </header>

        <div className="pf-stats">
          {stats.map((s) => <StatCard key={s.label} label={`${s.label} · ${s.note}`} value={s.value} />)}
        </div>

        <Section id="experience" title="Experience" lead="Healthcare software, IoT and AI, and ERP delivery across three teams.">
          <div className="pf-stack">
            {experience.map((job) => (
              <Card key={job.id} variant={job.status === 'current' ? 'accent' : 'elevated'}>
                <CardHeader>
                  <div className="pf-row">
                    <CardTitle>{job.role} · {job.company}</CardTitle>
                    <Badge variant={job.status === 'current' ? 'solid' : 'soft'}>{job.period}</Badge>
                  </div>
                </CardHeader>
                <CardBody>
                  <ul className="pf-list">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </CardBody>
                <CardFooter>{job.tags.map((t) => <Chip key={t}>{t}</Chip>)}</CardFooter>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects" lead="Personal projects, with live demos where one is deployed. New ones get added here as they ship.">
          <div className="pf-grid">
            {projects.map((p) => (
              <Card key={p.name} interactive={false}>
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>{p.summary}</CardDescription>
                </CardHeader>
                <CardBody>
                  {p.note && <Text size="sm" tone="muted">{p.note}</Text>}
                </CardBody>
                <CardFooter>
                  {p.tags.map((t) => <Chip key={t}>{t}</Chip>)}
                </CardFooter>
                {(p.live || p.code) && (
                  <CardFooter>
                    {p.live && <LinkButton href={p.live} external size="sm">Live demo</LinkButton>}
                    {p.code && <LinkButton href={p.code} external size="sm" variant="outline">Source</LinkButton>}
                  </CardFooter>
                )}
              </Card>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="pf-grid pf-grid-3">
            {skills.map((g) => (
              <Card key={g.group} padding="sm">
                <CardHeader><CardTitle>{g.group}</CardTitle></CardHeader>
                <CardBody><div className="pf-chips">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</div></CardBody>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education & certifications">
          <div className="pf-grid">
            <Card>
              <CardHeader><CardTitle>Education</CardTitle></CardHeader>
              <CardBody>
                {education.map((e, i) => (
                  <div key={e.school}>
                    {i > 0 && <Divider className="pf-divider" />}
                    <Text weight="semibold">{e.school}</Text>
                    <Text size="sm">{e.degree}</Text>
                    <Text size="sm" tone="muted">{e.meta}</Text>
                  </div>
                ))}
              </CardBody>
            </Card>
            <Card>
              <CardHeader><CardTitle>Certifications</CardTitle><CardDescription>Anthropic Academy, 2026</CardDescription></CardHeader>
              <CardBody>
                <div className="pf-chips">{certifications.anthropic.map((c) => <Chip key={c}>{c}</Chip>)}</div>
                <Divider className="pf-divider" />
                <ul className="pf-list">{certifications.other.map((c) => <li key={c}>{c}</li>)}</ul>
              </CardBody>
            </Card>
          </div>
        </Section>

        <Section id="contact" title="Let's talk" lead="Hiring for a healthcare, full-stack or AI-tooling role? The quickest way to reach me is email.">
          <Card variant="accent" padding="lg">
            <div className="pf-contact">
              <div>
                <Text size="lg" weight="semibold"><Link href={`mailto:${profile.email}`}>{profile.email}</Link></Text>
                <Text tone="muted">{profile.location}</Text>
              </div>
              <div className="pf-cta">
                <LinkButton href={mailtoUrl} size="lg">Email me</LinkButton>
                <LinkButton href={resumeUrl} download size="lg" variant="outline">Download resume</LinkButton>
              </div>
            </div>
          </Card>
        </Section>
      </main>
      <footer className="pf-footer">
        <Text size="sm" tone="muted">
          © {new Date().getFullYear()} {profile.shortName}. Built with <Link href="https://xcal1burgtr.github.io/ui_library/" external>Xtremisx UI</Link>, loaded live from its Module Federation remote.
        </Text>
      </footer>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <RemoteBoundary>
      <Suspense fallback={<div className="pf-loading">Loading portfolio…</div>}>
        <Page />
      </Suspense>
    </RemoteBoundary>
  );
}
