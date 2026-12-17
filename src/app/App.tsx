import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Github,
  Linkedin,
  Sun,
  Download,
  Cloud,
  Database,
  Layers,
  Zap,
  Coffee,
  Crown,
  Pill,
  ListChecks,
} from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { translations } from './content';
import { Rooster } from './Rooster';
import cv from '../../CV_Software engineer_Nguyễn Bá Anh Khôi.pdf';
import avatar from '../pic/anh khôi.jpg';

gsap.registerPlugin(useGSAP);
const email = 'khoibadk2005@gmail.com';
const github = 'https://github.com/Khoidep-zai';
const linkedin = 'https://www.linkedin.com/in/nguyễn-bá-anh-khôi-896574356';

function ContactForm({ vi }: { vi: boolean }) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'error' | 'done'>(
    'idle',
  );
  const [invalid, setInvalid] = useState<string[]>([]);
  const errors = {
    name: vi ? 'Nhập họ tên của bạn.' : 'Enter your name.',
    email: vi ? 'Nhập email hợp lệ, ví dụ ban@example.com.' : 'Enter a valid email, e.g. you@example.com.',
    message: vi ? 'Nhập nội dung lời nhắn.' : 'Write a message.',
  };
  return (
    <form
      noValidate
      onInput={(event) => {
        const field = event.target as HTMLInputElement;
        if (status !== 'pending') setStatus('idle');
        if (field.validity.valid && field.value.trim())
          setInvalid((fields) => fields.filter((key) => key !== field.name));
      }}
      name="contact"
      method="post"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[required]'));
        const missing = fields.filter(field => !field.validity.valid || !field.value.trim());
        setInvalid(missing.map(field => field.name));
        if (missing.length) {
          missing[0].focus();
          return;
        }
        const body = new URLSearchParams();
        new FormData(form).forEach((value, key) =>
          body.set(key, String(value)),
        );
        setStatus('pending');
        try {
          const response = await fetch('/', {
            method: 'POST',
            body,
            signal: AbortSignal.timeout(12000),
          });
          // A static SPA fallback can return index.html with HTTP 200.
          if (
            !response.ok ||
            !response.headers.has('x-nf-request-id') ||
            (await response.text()).includes('id="root"')
          )
            throw Error();
          setStatus('done');
          form.reset();
        } catch {
          setStatus('error');
        }
      }}
    >
      <input type="hidden" name="form-name" value="contact" />
      <input hidden name="bot-field" tabIndex={-1} autoComplete="off" />
      {(['name', 'email', 'message'] as const).map(key => {
        const error = invalid.includes(key);
        const props = {
          name: key, required: true, readOnly: status === 'pending',
          'aria-invalid': error, 'aria-describedby': error ? key + '-error' : undefined,
        };
        return (
          <label key={key}>
            {key === 'name' ? (vi ? 'Họ tên' : 'Name') : key === 'email' ? 'Email' : (vi ? 'Lời nhắn' : 'Message')}
            {key === 'message' ? <textarea {...props} maxLength={3000} rows={4} /> :
              <input {...props} type={key === 'email' ? 'email' : 'text'} autoComplete={key} maxLength={key === 'email' ? 254 : 100} />}
            {error && <span className="error" id={key + '-error'}>{errors[key]}</span>}
          </label>
        );
      })}
      <button className="primary" disabled={status === 'pending'}>
        {status === 'pending' ? (vi ? 'Đang gửi…' : 'Sending…') : vi ? 'Gửi lời nhắn' : 'Send message'}{' '}
        <ArrowUpRight />
      </button>
      <p role="status" className={status}>
        {status === 'done'
          ? vi
            ? 'Đã gửi. Cảm ơn bạn!'
            : 'Sent. Thank you!'
          : status === 'error'
            ? vi
              ? 'Chưa xác nhận được tin nhắn. Vui lòng liên hệ qua email.'
              : 'Delivery unconfirmed. Please email me directly.'
            : ''}
      </p>
    </form>
  );
}

export default function App() {
  const [lang, setLang] = useState<'en' | 'vi'>(() =>
    localStorage.getItem('lang') === 'en' ? 'en' : 'vi',
  );
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const vi = lang === 'vi';
  const {
    nav,
    hero,
    experience,
    about,
    projects,
    skills,
    notes,
    certificates,
    contact,
    footer,
  } = translations[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);
  }, [lang]);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.intro > *', {
          y: 24,
          opacity: 0,
          stagger: 0.09,
          duration: 0.8,
          ease: 'power3.out',
        });
        gsap.from('figure', {
          scale: 0.86,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} id="top">
      <header onKeyDown={event => {
        if (menu && event.key === 'Escape') {
          setMenu(false);
          root.current?.querySelector<HTMLButtonElement>('.menu')?.focus();
        }
      }}>
        <a className="logo" href="#top">
          <Sun /> Khôi.dev
        </a>
        <button className="menu" aria-controls="navigation" aria-expanded={menu}
          aria-label={vi ? 'Điều hướng' : 'Navigation'} onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={menu ? 'open' : ''} onClick={() => setMenu(false)}>
          {['experience', 'projects', 'about', 'skills', 'contact'].map(
            (key) => (
              <a key={key} href={'#' + key}>
                {nav[key]}
              </a>
            ),
          )}
        </nav>
        <button
          className="lang"
          onClick={() => setLang(vi ? 'en' : 'vi')}
          aria-label={vi ? 'Switch to English' : 'Chuyển sang tiếng Việt'}
        >
          <b>EN</b> / <b>VI</b>
        </button>
      </header>
      <main>
        <div className="hero">
          <div className="intro">
            <small>
              <i />
              {hero.status}
            </small>
            <h1>
              Nguyễn Bá
              <br />
              <span>Anh Khôi.</span>
            </h1>
            <p>
              {vi ? 'Kỹ sư phần mềm' : 'Software Engineer'} <span>/</span>{' '}
              Backend & Cloud
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                {hero.ctaProjects}
                <ArrowDown />
              </a>
              <a
                href={cv}
                download="CV_Software engineer_Nguyễn Bá Anh Khôi.pdf"
              >
                {vi ? 'Tải CV' : 'Get CV'}
                <Download />
              </a>
            </div>
          </div>
          <Rooster vi={vi} />
        </div>
        <div className="strip">
          <small>{hero.location} &nbsp; · &nbsp; UTC+7</small>
          <a href={github} aria-label="GitHub">
            <Github />
          </a>
          <a href={linkedin} aria-label="LinkedIn">
            <Linkedin />
          </a>
        </div>

        <section id="experience">
          <h2>
            <em>01</em>
            {nav.experience}
          </h2>
          <div className="aws">
            <div>
              <small>{experience.period}</small>
              <h3>Amazon Web Services {vi ? 'Việt Nam' : 'Vietnam'}</h3>
              <b>{experience.role}</b>
              <ul>{experience.steps.map(step => <li key={step}>{step}</li>)}</ul>
              <a href="https://khoidep-zai.github.io/fcj-workshop-template-NBAK/en/">
                First Cloud AI Journey · Workforce Bootcamp <ArrowUpRight />
              </a>
            </div>
            <div className="flow">
              <Cloud size={74} />
              <div>
                <b>
                  <Database /> S3
                </b>{' '}
                →{' '}
                <b>
                  <Layers /> SQS
                </b>{' '}
                →{' '}
                <b>
                  <Zap /> Lambda
                </b>
              </div>
              <small>Rekognition + Textract</small>
            </div>
          </div>
        </section>
        <section id="projects">
          <h2>
            <em>02</em>
            {projects.title}
          </h2>
          {projects.items.map((p, i) => (
            <article key={p.link}>
              <aside>
                <small>{p.period}</small>
                <b>{projects.leader}</b>
                <span>{p.team}</span>
              </aside>
              <div>
                <h3>{[<Coffee />, <Crown />, <Pill />, <ListChecks />][i]}{p.name}</h3>
                <strong>{p.tags.join(' · ')}</strong>
                <p>{p.desc}</p>
                <a href={p.link}>
                  {projects.github}
                  <ArrowUpRight />
                </a>
                {i === 0 && (
                  <a href="https://takeshop.netlify.app">
                    {vi ? 'Xem trang web' : 'Live website'} <ArrowUpRight />
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>
        <section id="about" className="split">
          <img loading="lazy" src={avatar} alt={vi ? "Chân dung Nguyễn Bá Anh Khôi" : "Portrait of Nguyễn Bá Anh Khôi"} />
          <div>
            <h2>
              <em>03</em>
              {about.title}
            </h2>
            <p>{about.bio}</p>
            <p>
              {about.goalNow} {about.goalLong} {about.goalLongRole}.
            </p>
            <h3>{about.eduSchool}</h3>
            {about.eduMajor} · {about.languageLevel}
          </div>
        </section>
        <section id="skills">
          <h2>
            <em>04</em>
            {skills.title}
          </h2>
          <div className="row focus">
            <h3>{skills.focus}</h3>
            <p>Python · Java · Spring Boot · AWS Lambda · SQS · PostgreSQL · Docker</p>
          </div>
          {(['backend', 'ai', 'frontend', 'tools'] as const).map((k, i) => (
            <div className="row" key={k}>
              <h3>{skills[k]}</h3>
              <p>
                {[
                  skills.backendItems,
                  skills.aiItems,
                  skills.frontendItems,
                  skills.toolItems,
                ][i].join(' · ')}
              </p>
            </div>
          ))}
          <div className="row">
            <h3>{skills.learning}</h3>
            <p>{skills.topic}</p>
          </div>
          <h3>{certificates.title}</h3>
          {certificates.items.map((c) => (
            <a className="cert" key={c.url} href={c.url}>
              {c.title} <ArrowUpRight />
            </a>
          ))}
        </section>
        <section id="notes">
          <h2><em>05</em>{notes.title}</h2>
          {notes.items.map(([title, body]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{body}</p>
            </details>
          ))}
        </section>
        <section id="contact" className="split">
          <div>
            <h2>
              <em>06</em>
              {contact.title}
            </h2>
            <p>{contact.desc}</p>
            <a href={'mailto:' + email}>
              {email}
              <ArrowUpRight />
            </a>
            <a href="tel:+84902094421">+84 902 094 421</a>
            <a href={github}>
              GitHub <Github />
            </a>
            <a href={linkedin}>
              LinkedIn <Linkedin />
            </a>
          </div>
          <ContactForm vi={vi} />
        </section>
      </main>
      <footer>
        © {new Date().getFullYear()} Nguyễn Bá Anh Khôi. {footer.rights}
        <a href="#top">↑ {vi ? 'Đầu trang' : 'Top'}</a>
      </footer>
    </div>
  );
}
