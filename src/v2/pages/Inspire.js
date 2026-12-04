import React, { useState } from 'react';
import { Accent, ArrowLink, ReelEmbed } from '../../redesign/ui';
import { YOUTUBE_SERIES, INSTAGRAM_REELS, SOCIAL_LINKS } from '../../utils/constants';
import { SERIES, VOICES_REELS, CONFERENCE_PLAYLIST, CONFERENCE_TALKS } from '../content';
import { SERIES_ART } from '../art';
import { YouTubeIcon, LinkedInIcon, InstagramIcon } from '../SocialIcons';

const TABS = [
  ['all', 'All Videos', 'All three series'],
  ['voices', 'Voices of Innovations', 'Interviews with innovators'],
  ['future', 'Future Innovators', 'Students and young founders'],
  ['conference', 'Conference Talks', 'Dialogues from ServDes’25'],
];

const Video = ({ url, title }) => (
  <div className="rd-video">
    <iframe src={url} title={title} loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
  </div>
);

export default function Inspire() {
  const [tab, setTab] = useState('all');
  const show = (k) => tab === 'all' || tab === k;
  const voices = YOUTUBE_SERIES[0];
  const voicesPlaylist = voices.embedUrl.replace('embed/videoseries', 'playlist');

  return (
    <main id="main-content">
      <section className="v2-head">
        <div className="rd-wrap v2-head__grid v2-head__grid--video">
          <div>
            <h1 className="rd-h1 rd-h1--page">Inspire: Videos, <Accent>Dialogues</Accent> &amp; Insights</h1>
            <p className="rd-lede rd-lede--lg">Conversations with global innovators, academic leaders, student builders, and design practitioners bridging theory and real-world practice.</p>
          </div>
          <figure className="v2-featured-video">
            <Video url={voices.embedUrl} title="Voices of Innovations — featured playlist" />
            <figcaption>Voices of Innovations — featured</figcaption>
          </figure>
        </div>
        <div className="rd-wrap">
          <div className="v2-channels" role="group" aria-label="Choose what to watch">
            {TABS.map(([v, label, note]) => {
              const Art = SERIES_ART[v];
              return (
                <button key={v} type="button" className={`v2-channel v2-channel--${v} ${tab === v ? 'is-on' : ''}`} aria-pressed={tab === v} onClick={() => setTab(v)}>
                  <Art />
                  <span className="v2-channel__text">
                    <span className="v2-channel__name">{label}</span>
                    <span className="v2-channel__note">{note}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {show('voices') && (
        <section className="v2-series" aria-labelledby="voices-title">
          <div className="rd-wrap">
            <div className="v2-series__row">
              <h2 id="voices-title" className="rd-h2">{SERIES.voices.name}</h2>
              <div>
                <p className="rd-body">{SERIES.voices.text}</p>
                <ArrowLink href={voicesPlaylist} target="_blank" rel="noopener noreferrer">Watch the series on YouTube</ArrowLink>
              </div>
            </div>
            <div className="rd-reels v2-reels">
              {VOICES_REELS.map((r) => <ReelEmbed key={r.code} code={r.code} title={r.title} />)}
            </div>
          </div>
        </section>
      )}

      {show('future') && (
        <section className="v2-series" aria-labelledby="future-title">
          <div className="rd-wrap">
            <div className="v2-series__row">
              <h2 id="future-title" className="rd-h2">{SERIES.future.name}</h2>
              <p className="rd-body">{SERIES.future.text}</p>
            </div>
            <div className="rd-reels v2-reels">
              {INSTAGRAM_REELS.map((code, i) => <ReelEmbed key={code} code={code} index={i + 1} />)}
            </div>
          </div>
        </section>
      )}

      {show('conference') && (
        <section className="v2-series" aria-labelledby="conf-title">
          <div className="rd-wrap">
            <div className="v2-series__row">
              <h2 id="conf-title" className="rd-h2">{SERIES.conference.name}</h2>
              <div>
                <p className="rd-body">{SERIES.conference.text}</p>
                <ArrowLink href={`https://www.youtube.com/playlist?list=${CONFERENCE_PLAYLIST}`} target="_blank" rel="noopener noreferrer">Watch the series on YouTube</ArrowLink>
              </div>
            </div>
            <ul className="v2-talks">
              {CONFERENCE_TALKS.map((t) => (
                <li key={t.video}>
                  <Video url={`https://www.youtube.com/embed/${t.video}`} title={`${t.title}, ${t.name}`} />
                  <h3>{t.title}</h3>
                  <p className="v2-talks__name">{t.name}</p>
                  <p className="v2-talks__role">{t.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="rd-section rd-section--tight">
        <div className="rd-wrap">
          <div className="v2-follow">
            <h2>New episodes and field stories published regularly.</h2>
            <ul>
              <li><ArrowLink href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer"><YouTubeIcon size={24} />YouTube @inno_mission</ArrowLink></li>
              <li><ArrowLink href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon colour="#0a66c2" size={22} />LinkedIn InnoMission</ArrowLink></li>
              <li><ArrowLink href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon size={22} />Instagram @inno_mission</ArrowLink></li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
