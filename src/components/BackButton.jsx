// src/components/BackButton.jsx: the way back to a list. The menu is on every page, so there is none to the homepage.
import { Link } from 'react-router-dom';
export default function BackButton({ to = '/', children }) { return to === '/' ? null : <p className="ph-back"><Link to={to}>{children}</Link></p>; }
