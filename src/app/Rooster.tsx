import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function Rooster({ vi }: { vi: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [hello, setHello] = useState(false);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setPaused(media.matches);
    media.addEventListener('change', change);
    const observer = new IntersectionObserver(([entry]) =>
      root.current?.classList.toggle('away', !entry.isIntersecting),
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', change);
    };
  }, []);
  useGSAP(
    () => {
      if (!hello || paused) return;
      gsap
        .timeline()
        .to('.bird', { y: -22, rotate: -5, duration: 0.22, ease: 'power2.out' })
        .to('.bird', { y: 0, rotate: 0, duration: 0.55, ease: 'bounce.out' });
    },
    { scope: root, dependencies: [hello, paused], revertOnUpdate: true },
  );
  return (
    <figure ref={root} className={paused ? 'paused' : ''}>
      <button
        type="button"
        className="scene"
        aria-label={vi ? 'Chào linh vật gà Ất Dậu đeo tai nghe bên laptop' : 'Greet the rooster mascot wearing headphones at a laptop'}
        aria-pressed={hello}
        onClick={() => setHello((v) => !v)}
      >
        <svg
          viewBox="0 0 600 560"
          aria-hidden="true"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <defs>
            <pattern
              id="dots"
              width="13"
              height="13"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="4" cy="4" r="2.5" stroke="none" fill="#ffab36" />
            </pattern>
            <path id="spark" d="M0-28Q4-4 23 0Q4 4 0 28Q-4 4-23 0Q-4-4 0-28Z" />
          </defs>
          <circle cx="314" cy="284" r="212" fill="#ffda59" stroke="none" />
          <path
            d="M105 290A210 210 0 0 0 524 290Z"
            fill="url(#dots)"
            stroke="none"
          />
          <g fill="#fffdf2" strokeWidth="4">
            <path d="M55 251Q26 251 33 232Q37 218 60 220C59 181 117 173 125 213Q163 201 166 234Q166 251 148 251Z" />
            <path d="M439 170Q410 169 422 146Q427 135 449 138C455 91 516 95 518 136C560 125 572 170 540 170Z" />
          </g>
          <g className="twinkle" fill="#b8f379" strokeWidth="4">
            <use href="#spark" x="161" y="105" />
            <use href="#spark" x="526" y="237" fill="#ff83bf" />
            <use href="#spark" x="67" y="335" fill="#a98bff" />
          </g>
          <ellipse
            cx="298"
            cy="478"
            rx="218"
            ry="21"
            fill="#231934"
            stroke="none"
          />
          <g className="bird">
            <path
              fill="#7550ee"
              d="M407 414C409 311 530 242 554 306Q569 352 485 372C555 342 594 411 481 420Q530 444 456 465Z"
            />
            <path
              fill="#5bdeba"
              d="M405 388Q493 248 520 284Q544 320 461 370Z"
            />
            <path
              fill="#ff795e"
              d="M388 405Q439 296 465 323Q488 348 430 408Z"
            />
            <path
              fill="#fffdf1"
              d="M212 445Q177 414 210 344L256 266L401 275Q522 416 422 461Q334 496 212 445Z"
            />
            <path
              fill="#ff7db4"
              d="M225 324Q334 397 414 309L432 344Q402 388 313 391L278 428L237 387Z"
            />
            <g className="head">
              <path
                fill="#ff494a"
                d="M263 174C150 161 148 60 227 93C196 18 288 7 293 84C344 13 405 104 323 150Z"
              />
              <path
                stroke="#ffac89"
                strokeWidth="9"
                fill="none"
                d="M246 60Q253 47 267 62M200 113L209 116"
              />
              <path
                fill="#37265b"
                d="M186 202C224 50 449 47 455 233L428 238C417 82 235 107 216 221Z"
              />
              <path
                fill="#fffdf1"
                d="M203 251C184 102 391 73 425 225L432 275Q467 305 417 310Q412 352 365 333Q348 375 294 348Q210 356 194 302Z"
              />
              <path fill="#ff494a" d="M213 277C162 325 226 359 242 290Z" />
              <path
                fill="#ffb532"
                d="M236 245Q206 237 164 268Q192 305 235 279Q256 268 236 245Z"
              />
              <path fill="none" d="M165 268L226 269" />
              <g className="eye" stroke="none" fill="currentColor">
                <ellipse cx="265" cy="233" rx="13" ry="22" />
                <circle cx="269" cy="225" r="5" fill="white" />
              </g>
              <path fill="none" d="M248 199Q261 188 276 196" />
              <ellipse
                fill="#ff98a9"
                stroke="none"
                cx="297"
                cy="271"
                rx="22"
                ry="12"
              />
              <path
                fill="#a183ff"
                d="M395 207Q408 153 368 114Q440 131 445 215Z"
              />
              <rect
                x="351"
                y="195"
                width="96"
                height="111"
                rx="43"
                fill="#43305e"
              />
              <rect
                x="368"
                y="198"
                width="85"
                height="105"
                rx="40"
                fill="#9465ff"
              />
              <ellipse
                cx="411"
                cy="251"
                rx="29"
                ry="37"
                fill="#c1acff"
                strokeWidth="4"
              />
              <path
                fill="#ffda59"
                strokeWidth="3"
                d="M421 221L392 254L408 253L401 280L431 244L415 246Z"
              />
            </g>
            <path
              className="wing"
              fill="#fffdf1"
              d="M415 383Q383 365 358 391C304 414 319 449 346 435Q351 456 373 443Q407 455 428 423"
            />
          </g>
          <g>
            <path
              fill="#a991fa"
              d="M138 452L95 321Q91 304 110 304H294Q309 305 315 323L356 453Z"
            />
            <path
              fill="#8155ed"
              d="M132 453L88 326Q84 311 100 311H284Q298 311 304 328L345 453Z"
            />
            <path
              fill="#c7acff"
              d="M130 452H411Q405 477 375 477H164Q140 477 130 452Z"
            />
            <path
              fill="none"
              stroke="#fffdf1"
              strokeWidth="8"
              d="M184 363L165 381L193 396M231 363L258 378L240 397M213 353L207 408"
            />
            <path
              fill="#bcf77b"
              strokeWidth="3"
              d="M277 405L289 414L303 409L300 423L311 433L295 435L289 447L282 434L267 433L278 421Z"
            />
          </g>
        </svg>
        <strong>
          {hello
            ? vi
              ? 'Ò ó o! Chào bạn!'
              : 'Cock-a-doodle-doo!'
            : 'Ất Dậu ’05'}
        </strong>
      </button>
      <button
        className="pause"
        aria-label={paused ? (vi ? 'Phát' : 'Play') : vi ? 'Tạm dừng' : 'Pause'}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </figure>
  );
}
