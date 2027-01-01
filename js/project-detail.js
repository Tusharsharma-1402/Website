/**
 * Shared renderer for individual Concept Case Study detail pages.
 */

import { CONCEPT_PROJECTS } from './data.js';
import { initShell } from './shell.js';
import { createEl } from './security.js';

export function mountProjectDetailPage(projectId) {
  initShell('portfolio');

  const proj = CONCEPT_PROJECTS.find((p) => p.id === projectId) || CONCEPT_PROJECTS[0];
  const host = document.getElementById('project-detail-root');
  if (!host) return;

  const others = CONCEPT_PROJECTS.filter((p) => p.id !== proj.id);
  const pageMap = {
    'concept-campus': 'project-meridian.html',
    'concept-hospitality': 'project-solis.html',
    'concept-cafe': 'project-sunbeam.html',
    'concept-retail': 'project-milo.html'
  };

  const pic = document.createElement('picture');
  pic.appendChild(createEl('source', { srcset: proj.imageWebp, type: 'image/webp' }));
  pic.appendChild(
    createEl('img', {
      src: proj.imageJpg,
      width: '1400',
      height: '787',
      alt: proj.imageAlt,
      style: 'border-radius:var(--radius-lg); width:100%; aspect-ratio:16/9; object-fit:cover; border:1px solid var(--line-subtle); box-shadow:var(--shadow-lg);'
    })
  );

  host.replaceChildren(
    createEl('section', { className: 'section', style: 'padding-top:calc(var(--header-height) + clamp(2.2rem, 5vh, 3.6rem)); padding-bottom:1.5rem;' }, [
      createEl('div', { className: 'container' }, [
        createEl('a', { href: 'portfolio.html', className: 'service-card__link', text: '← Back to All Concept Case Studies' }),
        createEl('div', { style: 'margin-top:1.1rem; max-width:780px;' }, [
          createEl('span', { className: 'service-card__num', text: `${proj.badge} · ${proj.industry}` }),
          createEl('h1', { className: 'title-xl', text: proj.title, style: 'margin-top:0.85rem;' }),
          createEl('p', { className: 'subtitle', text: proj.outcomeNote, style: 'margin-top:0.85rem;' })
        ])
      ])
    ]),

    createEl('section', { className: 'section section--tight' }, [
      createEl('div', { className: 'container' }, [
        pic,
        createEl('div', { className: 'spotlight-grid', style: 'margin-top:2rem;' }, [
          createEl('div', { className: 'card', style: 'display:flex; flex-direction:column; gap:1.25rem;' }, [
            createEl('div', {}, [
              createEl('span', { className: 'kicker', text: '01 · Business Challenge' }),
              createEl('p', { className: 'small-muted', text: proj.problem, style: 'font-size:0.95rem;' })
            ]),
            createEl('div', {}, [
              createEl('span', { className: 'kicker', text: '02 · Growth Strategy' }),
              createEl('p', { className: 'small-muted', text: proj.strategy, style: 'font-size:0.95rem;' })
            ]),
            createEl('div', {}, [
              createEl('span', { className: 'kicker', text: '03 · Design Solution' }),
              createEl('p', { className: 'small-muted', text: proj.designSolution, style: 'font-size:0.95rem;' })
            ]),
            createEl('div', {}, [
              createEl('span', { className: 'kicker', text: '04 · Technical Implementation' }),
              createEl('p', { className: 'small-muted', text: proj.technicalImplementation, style: 'font-size:0.95rem;' })
            ])
          ]),

          createEl('aside', { className: 'card', style: 'display:flex; flex-direction:column; justify-content:space-between; gap:1.5rem;' }, [
            createEl('div', {}, [
              createEl('span', { className: 'kicker', text: '05 · Scope Deliverables' }),
              createEl('h2', { className: 'title-md', text: 'Architecture Components' }),
              createEl(
                'ul',
                { className: 'simple-list', style: 'margin-top:1rem;' },
                proj.deliverables.map((d) =>
                  createEl('li', {}, [
                    createEl('span', { className: 'check-circle', text: '✓' }),
                    createEl('span', { text: d, style: 'color:var(--ink-primary);' })
                  ])
                )
              )
            ]),
            createEl('div', { style: 'display:flex; flex-direction:column; gap:0.65rem;' }, [
              createEl('a', {
                href: `contact.html?industry=${proj.industryId}&service=${encodeURIComponent(proj.title)}`,
                className: 'btn btn--primary',
                style: 'width:100%;',
                text: 'Request a Similar Architecture →'
              }),
              createEl('a', {
                href: `packages.html?industry=${proj.industryId}`,
                className: 'btn btn--secondary',
                style: 'width:100%;',
                text: 'Estimate Leads & Compare Packages'
              })
            ])
          ])
        ])
      ])
    ]),

    createEl('section', { className: 'section section--tinted section--tight' }, [
      createEl('div', { className: 'container' }, [
        createEl('h2', { className: 'title-md', text: 'More Internal Concept Studies', style: 'margin-bottom:1.25rem;' }),
        createEl(
          'div',
          { className: 'three-col' },
          others.map((o) =>
            createEl('a', { href: pageMap[o.id] || 'portfolio.html', className: 'service-mini-card' }, [
              createEl('span', { className: 'service-card__num', text: `${o.badge} · ${o.industry}` }),
              createEl('strong', { text: o.title, style: 'font-family:var(--font-display); font-size:1.1rem;' }),
              createEl('span', { className: 'service-card__link', text: 'Read Case Study →' })
            ])
          )
        )
      ])
    ])
  );
}
