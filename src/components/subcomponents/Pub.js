import { useState } from 'react';
import parse from 'html-react-parser';
import './Pub.scss';

const asset = path => `${process.env.PUBLIC_URL}/assets/${path}`;

function Citation({ file, title }) {
  const [status, setStatus] = useState('');
  const url = asset('bib/' + file);

  async function copy() {
    try {
      const response = await fetch(url);
      const citation = (await response.text()).trim();
      if (!response.ok || !citation.startsWith('@')) throw new Error('Invalid citation');
      await navigator.clipboard.writeText(citation);
      setStatus('Copied!');
      setTimeout(() => setStatus(''), 2000);
    } catch {
      setStatus('Open BibTeX');
    }
  }

  return <>
    <button type="button" onClick={copy} aria-label={'Copy BibTeX for ' + title}>
      <span aria-live="polite">{status === 'Copied!' ? status : 'Copy BibTeX'}</span>
    </button>
    {status === 'Open BibTeX' && <a href={url} target="_blank" rel="noopener noreferrer">Open BibTeX</a>}
  </>;
}

export default function Pub({ paper }) {
  const { key, title, plainTitle, authors, venue, comment, awards, award, image, bibtex } = paper;
  const links = [
    ['PDF', paper.pdf && asset('pdf/' + paper.pdf)],
    ['Appendix', paper.appendix && asset('pdf/' + paper.appendix)],
    ['Video', paper.video], ['Demo', paper.demo], ['GitHub', paper.github], [paper.arxiv?.includes('/pdf/') ? 'arXiv PDF' : 'arXiv', paper.arxiv],
  ];
  return (
    <article id={key} className="singlePub">
      <div className="singlePubImage" style={{ backgroundImage: `url("${asset('pubfig/' + image)}")` }} />
      <div className="singlePubInfo">
        {(awards || (award ? [{ title: award }] : [])).map(item =>
          <h4 className="award" key={item.title}>🏆 <i>
            {item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a> : item.title}
          </i></h4>
        )}
        <h3>{parse(title)}</h3>
        <p className="authors">{parse(authors.replace('Hyeon Jeon', '<b><u>Hyeon Jeon</u></b>'))}</p>
        <p className="venue">{parse(venue)}{comment && <>, {parse(comment)}</>}</p>
        <div className="metadata">
          {!paper.pdf && !paper.arxiv && <span>PDF (TBA)</span>}
          {links.map(([label, url]) => url && <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
          {bibtex && <Citation file={bibtex} title={plainTitle} />}
          <a href={'/publications#' + key} aria-label={'Permalink to ' + plainTitle}>Permalink</a>
        </div>
      </div>
    </article>
  );
}
