// src/pages/RoadmapList.jsx: /roadmaps
import { ROADMAPS } from '../data/roadmaps';
import { TILES } from '../data/catalog';
import PageHead from '../components/PageHead';
import Tile from '../components/Tile';

export default function RoadmapList() {
  return (
    <main className="pg">
      <PageHead title="Career roadmaps" wide>What to learn first, what comes after it, and how long it really takes. Each phase ends with a project.</PageHead>
      <div className="pg-in pg-wide">
        <ul className="tiles">{ROADMAPS.map((r) => <Tile key={r.slug} t={{ k: 'read', s: [], ...TILES.find((t) => t.u === `/roadmaps/${r.slug}`), u: `/roadmaps/${r.slug}`, t: r.title.replace(/ \d{4}$/, ''), w: `${r.estimatedHours} hours`, q: r.description }} foot={`${r.phases.length} phases, ${String(r.difficulty).toLowerCase()}`} />)}</ul>
      </div>
    </main>
  );
}
