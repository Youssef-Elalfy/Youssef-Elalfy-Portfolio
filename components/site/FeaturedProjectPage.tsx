import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { Project, ProjectImage } from '@/types';
import { getCaseStudy } from '@/data/case-studies';
import { StatusBadge, hasArabic } from '@/components/home/StatusBadge';
import { LanguageSwitch } from '@/components/i18n/LanguageSwitch';
import { SITE_URL, alternates, localePath, type Locale } from '@/i18n/config';
import { format, getDictionary } from '@/i18n';
import { getAllProjects, getRecentProjects } from '@/i18n/projects';
import { ProjectImageButton, ProjectMedia } from './FeaturedProjectGallery';
import { FeaturedProjectFilm } from './FeaturedProjectFilm';
import { MotionDirector } from '@/components/motion/MotionDirector';
import { RevealText } from '@/components/motion/RevealText';
import styles from './featured-project.module.css';

export function featuredProjectMetadata(slug: string, locale: Locale): Metadata {
  const t = getDictionary(locale).caseStudy;
  const project = getRecentProjects(locale).find(item => item.slug === slug);
  if (!project) return { title: t.notFound };
  const title = format(t.metaTitle, { title: project.title });
  const path = '/projects/' + slug;
  const site = locale === 'ar' ? 'يوسف الألفي' : 'Youssef Elalfy';
  const cover = project.gallery?.[0];

  return {
    title,
    description: project.description,
    metadataBase: new URL(SITE_URL),
    alternates: alternates(path, locale),
    openGraph: {
      title: title + ' | ' + site,
      type: 'article',
      description: project.description,
      url: localePath(locale, path),
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: cover && [{ url: cover.src, alt: cover.alt, width: cover.width, height: cover.height }],
    },
    twitter: { card: 'summary_large_image', title: title + ' | ' + site, description: project.description, images: cover && [cover.src] },
  };
}

type Copy = ReturnType<typeof getDictionary>['caseStudy'];
type Shot = { image: ProjectImage; index: number };
type ProjectPath = (project: Project) => string;
const wideSizes = '(max-width: 900px) 92vw, (max-width: 1700px) 92vw, min(94vw, 2600px)';
const pairSizes = '(max-width: 700px) 92vw, (max-width: 1700px) 46vw, min(47vw, 1300px)';

function Figure({ shot, cover = false, drift = false, sizes = wideSizes }: { shot: Shot; cover?: boolean; drift?: boolean; sizes?: string }) {
  return (
    <figure className={styles.figure} data-reveal={drift ? 'drift' : undefined} data-drift-amount={drift ? '1' : undefined}>
      <div className={styles.frame} data-reveal={cover ? undefined : 'media'}>
        <ProjectImageButton image={shot.image} index={shot.index} sizes={sizes} cover={cover} />
      </div>
      <figcaption>{shot.image.caption}</figcaption>
    </figure>
  );
}

function Story({ id, label, title, children }: { id: string; label?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={styles.story} aria-labelledby={id + '-title'}>
      <div className={styles.chapterTitle}>
        {label && <p>{label}</p>}
        <RevealText as="h2" id={id + '-title'} text={title} />
      </div>
      <div className={styles.prose}>{children}</div>
    </section>
  );
}

function ProjectActions({ project, locale }: { project: Project; locale: Locale }) {
  const { caseStudy: t, work } = getDictionary(locale);
  const live = project.live_url;
  if (!live && !project.github_url) return null;

  return (
    <section id="project-links" className={styles.linkSection} aria-labelledby="project-links-title">
      <h2 id="project-links-title">{t.projectLinks}</h2>
      <div className={styles.actions}>
        {live && <a href={live} target="_blank" rel="noopener noreferrer" className={styles.primary}>{work.liveWebsite} <ArrowUpRight size={17} aria-hidden="true" className="flip-rtl" /><span className="sr-only">{work.newTab}</span></a>}
        {project.github_url && <a href={project.github_url} target="_blank" rel="noopener noreferrer" className={styles.secondary}><Github size={17} aria-hidden="true" /> {t.source}<span className="sr-only">{work.newTab}</span></a>}
      </div>
    </section>
  );
}

function LabResults({ t }: { t: Copy }) {
  return (
    <>
      <dl className={styles.metrics}>
        <div><dt>{t.lab.tests}</dt><dd dir="ltr">54</dd></div>
        <div><dt>{t.lab.responsive}</dt><dd dir="ltr">132</dd></div>
        <div><dt>{t.lab.desktop}</dt><dd dir="ltr">1.01 s</dd></div>
        <div><dt>{t.lab.mobile}</dt><dd dir="ltr">2.30 s</dd></div>
      </dl>
      <p>{t.lab.conditions}</p>
      <a className={styles.textLink} href="https://github.com/Youssef-Elalfy/black-fox-coffee#verification-and-laboratory-performance" target="_blank" rel="noopener noreferrer">{t.lab.source}</a>
    </>
  );
}

function ProjectNavigation({ previous, next, t, casePath, workPath }: { previous: Project; next: Project; t: Copy; casePath: ProjectPath; workPath: string }) {
  return (
    <nav className={styles.next} aria-label={t.featuredNavigation}>
      <Link className={styles.previousProject} href={casePath(previous)}>
        <span><ArrowLeft size={16} aria-hidden="true" className="flip-rtl" /> {t.previous}</span>
        <bdi>{previous.title}</bdi>
      </Link>
      <Link className={styles.nextProject} href={casePath(next)} style={{ '--next': next.accent ?? '#c8ff3d' } as CSSProperties} data-reveal="fade">
        <span>{t.next} <ArrowUpRight size={22} aria-hidden="true" className="flip-rtl" /></span>
        <bdi>{next.title}</bdi>
      </Link>
      <Link href={workPath} className={styles.textLink}>{t.backAll}</Link>
    </nav>
  );
}

export function FeaturedProjectPage({ slug, locale }: { slug: string; locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.caseStudy;
  const all = [...getRecentProjects(locale), ...getAllProjects(locale)];
  const current = all.findIndex(item => item.slug === slug);
  const project = all[current];
  if (!project) notFound();
  const next = all[(current + 1) % all.length];
  const previous = all[(current - 1 + all.length) % all.length];
  const workPath = localePath(locale, '/') + '#work';
  const casePath: ProjectPath = item => localePath(locale, '/projects/' + item.slug);
  const study = getCaseStudy(slug, locale);
  const isConcept = project.status === 'Design concept';
  const [cover, ...rest] = project.gallery ?? [];
  const isDevice = (image: ProjectImage) => image.viewport !== undefined;
  const devices = rest.filter(isDevice);
  const focus = study?.focus && rest.find(image => image.src.endsWith('/' + study.focus));
  const details = rest.filter(image => !isDevice(image) && image !== focus);
  const images = [...(cover ? [cover] : []), ...(focus ? [focus] : []), ...details, ...devices];
  const shot = (image: ProjectImage): Shot => ({ image, index: images.indexOf(image) });
  const path = '/projects/' + project.slug;
  const palette = { '--accent': project.accent ?? '#c8ff3d', '--case-surface': study?.surface ?? '#111815' } as CSSProperties;

  return (
    <div className={styles.page} data-treatment={study?.treatment} data-project={slug} style={palette}>
      <a className={styles.skipLink} href="#overview">{t.skip}</a>
      <header className={styles.header}>
        <Link href={localePath(locale, '/')} className={styles.brand} aria-label={t.home} dir="ltr">ELALFY<span>.</span></Link>
        <div className={styles.headerEnd}>
          <div className={styles.langCapsule}><LanguageSwitch path={path} className="in-case" /></div>
          <Link href={workPath} className={styles.back}><ArrowLeft size={16} aria-hidden="true" className="flip-rtl" /> {t.allWork}</Link>
        </div>
      </header>

      <main className={styles.main}>
        <ProjectMedia key={slug} images={images} title={project.title}>
          <section className={styles.hero} aria-labelledby="project-title">
            <div className={styles.heroHeadline}>
              <div className={styles.kicker}>
                {project.aka && <span lang={hasArabic(project.aka) ? 'ar' : undefined} dir="auto" className={styles.aka}>{project.aka}</span>}
                <span>{project.category}</span>
              </div>
              <RevealText as="h1" id="project-title" text={project.title} />
            </div>
            <div className={styles.heroCopy}>
              {project.tagline && <p className={styles.tagline} data-reveal="fade">{project.tagline}</p>}
              <p className={styles.description}>{project.description}</p>
            </div>
            <dl className={styles.facts}>
              {project.year && <div><dt>{t.year}</dt><dd><bdi>{project.year}</bdi></dd></div>}
              <div><dt>{t.myPart}</dt><dd>{project.role}</dd></div>
              <div><dt>{t.status}</dt><dd><StatusBadge status={project.status} labels={dict.status} /></dd></div>
            </dl>
          </section>

          {cover && (
            <div id="gallery" className={styles.cover}>
              <Figure shot={shot(cover)} cover />
              {project.image_note && <p className={styles.mediaNote}>{project.image_note}</p>}
            </div>
          )}

          {project.film && <FeaturedProjectFilm film={project.film} />}

          <Story id="overview" title={t.overview}>
            <p className={styles.lead} data-reveal="fade">{project.purpose ?? project.description}</p>
            {study?.experience && <p>{study.experience}</p>}
            {!cover && project.image_note && <p className={styles.mediaNote}>{project.image_note}</p>}
          </Story>

          {study && (
            <section id="direction" className={styles.direction} aria-labelledby="direction-title" data-has-image={Boolean(focus)}>
              <div className={styles.directionCopy}>
                <p className={styles.sectionLabel}>{t.direction}</p>
                <RevealText as="h2" id="direction-title" text={study.direction.title} />
                <p data-reveal="fade">{study.direction.body}</p>
              </div>
              {focus && <Figure shot={shot(focus)} drift sizes="(max-width: 900px) 92vw, (max-width: 1700px) 61vw, min(52vw, 1700px)" />}
            </section>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <Story id="challenge" title={t.challenge}>
              <dl className={styles.decisions}>
                {project.challenges.map(challenge => <div key={challenge.title}><dt>{challenge.title}</dt><dd>{challenge.solution}</dd></div>)}
              </dl>
            </Story>
          )}

          {details.length > 0 && (
            <section className={styles.experience} aria-labelledby="experience-title">
              <RevealText as="h2" id="experience-title" text={isConcept ? t.designDetails : t.experience} />
              <div className={styles.details}>
                {details.map((image, index) => <Figure key={image.src} shot={shot(image)} sizes={details.length % 2 === 1 && index === 0 ? wideSizes : pairSizes} />)}
              </div>
            </section>
          )}

          {study?.motion && (
            <Story id="interaction" label={t.interaction} title={study.motion.title}>
              <p className={styles.lead} data-reveal="fade">{study.motion.body}</p>
            </Story>
          )}

          {devices.length > 0 && (
            <section className={styles.responsive} aria-labelledby="responsive-title">
              <RevealText as="h2" id="responsive-title" text={t.responsive} />
              <div className={styles.devices}>
                {devices.map(image => <div key={image.src} data-device={image.viewport}>
                  <Figure shot={shot(image)} sizes={image.viewport === 'tablet' ? '(max-width: 700px) 86vw, 600px' : '(max-width: 500px) 75vw, 315px'} />
                </div>)}
              </div>
            </section>
          )}

          <Story id="engineering" title={isConcept ? t.theDesign : t.howBuilt}>
            <p className={styles.lead}>{project.architecture}</p>
            <ul className={styles.stack} aria-label={t.builtWith}>{project.technologies.map(tech => <li key={tech} dir="ltr">{tech}</li>)}</ul>
            {project.features && project.features.length > 0 && (
              <>
                <h3>{isConcept ? t.explores : t.implemented}</h3>
                <ul className={styles.features}>{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
              </>
            )}
          </Story>

          <Story id="results" title={t.whereStands}>
            {slug === 'black-fox-coffee' && <LabResults t={t} />}
            <p>{project.status_note}</p>
          </Story>

          <ProjectActions project={project} locale={locale} />
          <ProjectNavigation previous={previous} next={next} t={t} workPath={workPath} casePath={casePath} />
        </ProjectMedia>
      </main>

      <footer className={styles.footer}>
        <span>{format(dict.footer.rights, { year: new Date().getFullYear() })}</span>
        <Link href={localePath(locale, '/') + '#contact'}>{t.talk}</Link>
      </footer>
      <MotionDirector key={slug} />
    </div>
  );
}
