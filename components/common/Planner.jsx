'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import Section from './Section';
import { planners } from '@/data/planner';
import { site } from '@/data/site';
import { prefersReducedMotion } from '@/hooks/media';

/**
 * Step-by-step questions that turn into a short brief. The visitor can place it in the
 * contact form or send it on WhatsApp. Nothing is sent until they choose to.
 */
export default function Planner({ page }) {
  const { title, intro, steps } = planners[page];
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const heading = useRef(null);
  const moved = useRef(false);

  const finished = step === steps.length;
  const current = steps[step];
  const chosen = current ? answers[current.key] ?? [] : [];
  const brief = steps.map(({ key }) => `${key}: ${(answers[key] ?? []).join(', ')}`).join('\n');

  // Keyboard and screen reader users follow along to the next question.
  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next) => { moved.current = true; setStep(next); };
  const pick = (label) => {
    const next = !current.multiple ? [label]
      : chosen.includes(label) ? chosen.filter((item) => item !== label) : [...chosen, label];
    setAnswers({ ...answers, [current.key]: next });
  };

  const useInForm = () => {
    window.dispatchEvent(new CustomEvent('planner:brief', { detail: brief }));
    document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  const whatsapp = site.contact.whatsapp
    && `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(`Hello, here is my plan:\n${brief}`)}`;

  return (
    <Section id="planner" icon="compass" eyebrow="Quick planner" title={title}>
      <div className="planner">
        <p className="planner-intro">{intro}</p>
        <div className="planner-bar" role="progressbar" aria-label="Planner progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={step}>
          <i style={{ width: `${(step / steps.length) * 100}%` }} />
        </div>

        {finished ? (
          <div className="planner-step" key="done">
            <h3 ref={heading} tabIndex={-1}>Your brief is ready</h3>
            <dl className="planner-brief">
              {steps.map(({ key }) => <div key={key}><dt>{key}</dt><dd>{answers[key].join(', ')}</dd></div>)}
            </dl>
            <div className="planner-actions">
              <button type="button" className="btn primary" onClick={useInForm}>Add to contact form <Icon name="arrow" /></button>
              {whatsapp && <a className="btn ghost" href={whatsapp} target="_blank" rel="noopener"><Icon name="whatsapp" /> Send on WhatsApp</a>}
              <button type="button" className="planner-link" onClick={() => { setAnswers({}); go(0); }}><Icon name="replay" /> Start again</button>
            </div>
          </div>
        ) : (
          <div className="planner-step" key={current.key}>
            <p className="planner-count">Question {step + 1} of {steps.length}</p>
            <h3 ref={heading} tabIndex={-1}>{current.question}</h3>
            {current.multiple && <p className="planner-hint">Choose all that apply.</p>}
            <div className="planner-options" role="group" aria-label={current.question}>
              {current.options.map(([icon, label]) => (
                <button key={label} type="button" aria-pressed={chosen.includes(label)} onClick={() => pick(label)}>
                  <span aria-hidden="true"><Icon name={icon} size={icon === 'ubereats' ? '30px' : '24px'} /></span>
                  {label}
                </button>
              ))}
            </div>
            <div className="planner-actions">
              {step > 0 && <button type="button" className="btn ghost" onClick={() => go(step - 1)}>Back</button>}
              <button type="button" className="btn primary" disabled={!chosen.length} onClick={() => go(step + 1)}>
                {step === steps.length - 1 ? 'See my brief' : 'Next'} <Icon name="arrow" />
              </button>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
