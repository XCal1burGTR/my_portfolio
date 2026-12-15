import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';
import { ThemeProvider, Navbar, Button, Card, Heading, Text, Link, Divider } from './ui';
import { profile, experience, projects, skills, education, certifications } from './data';

const resumeUrl = `${import.meta.env.BASE_URL}${profile.resume}`;
const mailtoUrl = `mailto:${profile.email}`;

const SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/** The library's Button renders a <button> only, so link-style buttons navigate in a click handler. */
function LinkButton({ href, download, external, ...rest }: { href: string; download?: boolean; external?: boolean; [k: string]: unknown }) {
  const go = () => {
    if (download) {
      const a = document.createElement('a');
      a.href = href;
      a.download = href.split('/').pop() || 'resume.pdf'; // explicit filename keeps the .pdf extension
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
        <h1>{profile.fullName}</h1>
        <p>{profile.role}. The interface library could not be loaded, so here are the essentials.</p>
        <p><a href={resumeUrl}>Download resume (PDF)</a> · <a href={mailtoUrl}>{profile.email}</a> · <a href={profile.linkedin}>LinkedIn</a> · <a href={profile.github}>GitHub</a></p>
      </div>
    );
  }
}

/** Which section is under the reading line, for the navbar's current-page marker. */
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 200 && setActive('');
    window.addEventListener('scroll', onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onTop); };
  }, []);
  return active;
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="pf-section" aria-labelledby={`${id}-h`}>
      <Heading level={2} size="md" id={`${id}-h`} className="pf-section-title">{title}</Heading>
      <div className="pf-section-body">{children}</div>
    </section>
  );
}

function Page() {
  const active = useActiveSection();
  return (
    <ThemeProvider page defaultMode="light" defaultAccent="black">
      <a className="pf-skip" href="#main">Skip to content</a>
      <Navbar
        sticky
        aria-label="Primary"
        brand={<a href="#top" className="pf-brand">{profile.name}</a>}
        links={SECTIONS.map((s) => ({ label: s.label, href: `#${s.id}`, current: active === s.id }))}
        actions={<LinkButton href={resumeUrl} download size="sm">Resume</LinkButton>}
      />
      <main id="main" className="pf-wrap">
        <header id="top" className="pf-hero">
          <Text size="sm" tone="muted" className="pf-eyebrow">{profile.role} · {profile.location}</Text>
          <Heading level={1} size="2xl" className="pf-name">{profile.fullName}</Heading>
          <Text size="lg" measure className="pf-intro">{profile.intro}</Text>
          <div className="pf-cta">
            <LinkButton href={resumeUrl} download size="lg">Download resume</LinkButton>
            <LinkButton href={mailtoUrl} size="lg" variant="outline">Email me</LinkButton>
          </div>
          <Text size="sm" tone="muted" className="pf-social">
            <Link href={profile.linkedin} external>LinkedIn</Link>
            <span aria-hidden="true"> · </span>
            <Link href={profile.github} external>GitHub</Link>
          </Text>
        </header>

        <Section id="experience" title="Experience">
          <ol className="pf-jobs">
            {experience.map((job) => (
              <li key={job.id} className="pf-job">
                <div className="pf-job-head">
                  <Heading level={3} size="sm">{job.role}, {job.company}</Heading>
                  <Text as="span" size="sm" tone="muted" className="pf-period">{job.period}</Text>
                </div>
                <ul className="pf-list">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <Text size="sm" tone="muted" className="pf-stack-line">{job.stack}</Text>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="pf-projects">
            {projects.map((p) => (
              <li key={p.name}>
                <Card variant="outlined" padding="md" className="pf-project">
                  <Heading level={3} size="sm">{p.name}</Heading>
                  <Text size="sm" className="pf-summary">{p.summary}</Text>
                  {p.note && <Text size="sm" tone="muted">{p.note}</Text>}
                  <Text size="sm" tone="muted" className="pf-stack-line">{p.stack}</Text>
                  {(p.live || p.code) && (
                    <div className="pf-links">
                      {p.live && <LinkButton href={p.live} external size="sm" aria-label={`${p.name}: open live demo`}>Live demo</LinkButton>}
                      {p.code && <LinkButton href={p.code} external size="sm" variant="outline" aria-label={`${p.name}: view source on GitHub`}>Source</LinkButton>}
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="pf-skills">
            {skills.map((s) => (
              <div key={s.group} className="pf-skill">
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education and certifications">
          <ul className="pf-edu">
            {education.map((e) => (
              <li key={e.school}>
                <Text weight="semibold">{e.school}</Text>
                <Text size="sm">{e.degree}</Text>
                <Text size="sm" tone="muted">{e.meta}</Text>
              </li>
            ))}
          </ul>
          <Divider className="pf-divider" />
          <ul className="pf-list">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        </Section>

        <Section id="contact" title="Contact">
          <Text size="lg" measure>Email is the quickest way to reach me. My resume is a one-click download.</Text>
          <Text size="lg" weight="semibold" className="pf-mail"><Link href={mailtoUrl}>{profile.email}</Link></Text>
          <div className="pf-cta">
            <LinkButton href={mailtoUrl} size="lg">Email me</LinkButton>
            <LinkButton href={resumeUrl} download size="lg" variant="outline">Download resume</LinkButton>
          </div>
        </Section>
      </main>
      <footer className="pf-footer">
        <Text size="sm" tone="muted">
          © {new Date().getFullYear()} {profile.fullName}. Built with <Link href="https://xcal1burgtr.github.io/ui_library/" external>Xtremisx UI</Link>, loaded from its Module Federation remote.
        </Text>
      </footer>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <RemoteBoundary>
      <Suspense fallback={<div className="pf-loading">Loading…</div>}>
        <Page />
      </Suspense>
    </RemoteBoundary>
  );
}
