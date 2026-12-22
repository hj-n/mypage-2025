import Title from './subcomponents/Title';
import './AcademicService.scss';

export default function AcademicService() {
  return (
    <section>
      <Title title="Academic Service" />
      <dl className="service">
        <dt>Associate Chair &amp; Program Committee</dt>
        <dd>
          <span><a href="https://chi2027.acm.org/authors/papers/program-committee/">ACM CHI 2027</a> (Papers, AC)</span>
          <span>ACM UIST 2026 (Papers, AC)</span>
          <span>ACM CHI 2026 (Posters, AC)</span>
          <span>ACM CHI 2025 (LBW, AC)</span>
          <span>AAAI 2027 (PC)</span>
          <span>IEEE PacificVis 2027 (Journal Track, PC)</span>
          <span>ACM IUI 2026–2027 (PC)</span>
          <span>IEEE VIS 2025 (Short Papers, PC)</span>
          <span>IEEE PacificVis 2026–2027 (VisNotes, PC)</span>
          <span>ACM CHI 2024 (Video Showcase, PC)</span>
        </dd>
        <dt>Co-Organizer</dt>
        <dd>
          <span>NII Shonan Meeting<small> on Dimensionality Reduction</small> (2028)</span>
          <span><small>Korea Visualization Workshop (</small>K-VIS<small>)</small> 2024–2026</span>
        </dd>
        <dt>Student Volunteer Chair</dt>
        <dd><span>IEEE VIS 2024–2026</span></dd>
        <dt>Workshop Program Committee</dt>
        <dd>
          <span>VisMeetsAI at PacificVis 2026–2027</span>
          <span>EuroVA 2027</span>
          <span>GDxDR at EuroVis 2026</span>
        </dd>
        <dt>Session Chair</dt>
        <dd><span>ACM CHI 2025</span></dd>
      </dl>
    </section>
  );
}
