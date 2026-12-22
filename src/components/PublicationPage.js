import { useEffect, useState } from 'react';
import { usePublications } from './Publications';
import Pub from './subcomponents/Pub';
import Title from './subcomponents/Title';
import './Publications.scss';

const sections = [
  ['thesis', 'Dissertation'],
  ['preprint', 'Preprints'],
  ['full', 'Journal Articles & Full Conference Papers'],
  ['short', 'Short Conference Papers'],
  ['others', 'Workshops, Posters & Domestic Publications (Selected)'],
];
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-–]/g, ' ');

export default function PublicationPage() {
  const { papers, loading, error } = usePublications();
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const [topic, setTopic] = useState('');
  const [first, setFirst] = useState(false);
  const years = [...new Set(papers.map(p => p.year))].sort((a,b) => b-a);
  const topics = [...new Set(papers.flatMap(p => p.topics || []))].sort();
  const words = normalize(query.trim()).split(/\s+/);
  const matches = papers.filter(p => {
    const text = normalize([p.plainTitle, p.authors, p.venue, p.year].join(' '));
    return (!year || String(p.year) === year) && (!topic || p.topics?.includes(topic))
      && (!first || /^Hyeon Jeon\b/.test(p.authors)) && words.every(w => text.includes(w));
  });

  useEffect(() => {
    document.title = 'Publications | Hyeon Jeon, Ph.D.';
    function jump() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
    jump();
    window.addEventListener('hashchange', jump);
    return () => window.removeEventListener('hashchange', jump);
  }, [papers]);

  function clear() {
    setQuery(''); setYear(''); setTopic(''); setFirst(false);
  }
  if (error) return <p role="alert">Could not load publications. Please refresh the page.</p>;
  if (loading) return <p role="status">Loading publications…</p>;
  return (
    <main>
      <div className="pubFilters" role="search" aria-label="Publications">
        <input type="search" aria-label="Search publications" placeholder="Search title, author or venue" value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Year" value={year} onChange={e => setYear(e.target.value)}>
          <option value="">All years</option>
          {years.map(y => <option key={y}>{y}</option>)}
        </select>
        <select aria-label="Topic" value={topic} onChange={e => setTopic(e.target.value)}>
          <option value="">All topics</option>
          {topics.map(t => <option key={t}>{t}</option>)}
        </select>
        <label><input type="checkbox" checked={first} onChange={e => setFirst(e.target.checked)} /> First author only</label>
        <button type="button" onClick={clear} disabled={!(query || year || topic || first)}>Reset</button>
      </div>
      <p className="pubIntro">See my <a href="https://hyeonword.com/cv/cv.pdf">CV</a> for the complete list.</p>
      {!matches.length && <p role="status">No matches. Try another keyword or reset the filters.</p>}
      {sections.map(([key, title]) => {
        const group = matches.filter(p => p.property.includes(key));
        return group.length ? <section key={key}>
          <Title title={title} />
          {group.map(p => <Pub key={p.key} paper={p} />)}
        </section> : null;
      })}
    </main>
  );
}
