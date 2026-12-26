// src/components/SiteLink.jsx: one link from src/data/siteGroups.js. Folders in public/ need a normal link, pages of the app a router link.
import { Link } from 'react-router-dom';
export default function SiteLink({ link, children, ...rest }) {
  return link.href ? <a href={link.href} {...rest}>{children ?? link.label}</a> : <Link to={link.to} {...rest}>{children ?? link.label}</Link>;
}
