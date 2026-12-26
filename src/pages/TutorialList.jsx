// src/pages/TutorialList.jsx: /tutorials. Courses and lab tutorials come from src/data/catalog.js, so a new series appears by itself.
import { TILES } from '../data/catalog';
import PageHead from '../components/PageHead';
import Tile from '../components/Tile';

const COURSES = TILES.filter((t) => t.u.startsWith('/tutorials/')), LABS = TILES.filter((t) => /^\/[a-z]+\/learn\/$/.test(t.u));
export default function TutorialList() {
  return (
    <main className="pg">
      <PageHead title="Tutorials" wide>Read a subject from its first chapter to the exam. Every course has code that runs, and quizzes on the way.</PageHead>
      <div className="pg-in pg-wide">
        <section><h2>Courses</h2><ul className="tiles">{COURSES.map((t) => <Tile key={t.u} t={t} />)}</ul></section>
        <section><h2>The theory of each lab</h2><ul className="tiles">{LABS.map((t) => <Tile key={t.u} t={t} />)}</ul></section>
      </div>
    </main>
  );
}
