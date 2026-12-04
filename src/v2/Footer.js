import React from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_LINKS } from '../utils/constants';
import { EMAIL, HQ, FOOTER_SUMMARY, FOOTER_COLUMNS } from './content';

export default function Footer() {
  return (
    <footer className="rd-footer v2-footer">
      <div className="rd-wrap">
        <div className="rd-footer__grid">
          <div className="rd-footer__brand">
            <img src="/logo.png" alt="InnoMission" className="rd-footer__logo" />
            <p>{FOOTER_SUMMARY}</p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="rd-footer__title">{col.title}</h2>
              <ul>
                {col.links.map((l) => <li key={l.path}><Link to={l.path}>{l.label}</Link></li>)}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="rd-footer__title">Connect</h2>
            <ul>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><span>{HQ}</span></li>
              <li><a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer">YouTube</a></li>
              <li><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="rd-footer__bottom">
          <p>© {new Date().getFullYear()} InnoMission. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
