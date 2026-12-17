// src/components/RouteTracker.jsx — Google Analytics on EVERY page, not just the homepage.
//
// Before: GA was loaded inside the homepage component only, so visits that started on an article,
// a BreakIt challenge or a tutorial (most search traffic) were never counted, and in-app navigation
// sent no page views at all. This loads GA once and sends a page_view on each route change.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { loadGA, fetchVisitorStats } from '../utils';
import { GA_ID } from '../constants';

export default function RouteTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    fetchVisitorStats(); // count this visit, whatever page it starts on
    if (GA_ID) loadGA(GA_ID, { sendPageView: false });
  }, []);

  useEffect(() => {
    if (!GA_ID || typeof window === 'undefined' || !window.gtag) return;
    window.gtag('event', 'page_view', {
      page_path: pathname + search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname, search]);

  return null;
}
