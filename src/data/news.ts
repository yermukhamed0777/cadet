import type { NewsItem } from '../types';
import { CHECKED_AT, RECHECKED_AT, URLS } from './sources';

/** Only official publications — summaries link to the original item. */
export const news: NewsItem[] = [
  {
    id: 'n-2027-clt',
    title: 'Naval Academy adds the Classic Learning Test',
    date: '2026-11-25',
    summary:
      'From the 2027 academic year (Class of 2031), USNA accepts the Classic Learning Test alongside the SAT and ACT. The official admissions page does not show a publication date; 25 November 2026 is the date this item was checked.',
    publisher: 'U.S. Naval Academy — Admissions',
    source: 'U.S. Naval Academy (usna.edu)',
    sourceUrl: URLS.annapolisHome,
    checkedAt: CHECKED_AT,
    applicableYear: 2027,
    status: 'verified',
  },
  {
    id: 'n-2031-kingspoint-open',
    title: 'Kings Point opens Class of 2031 applications',
    date: '2026-05-01',
    summary:
      'Class of 2031 applications opened May 1, 2026 and close February 1, 2027. The Merchant Marine Academy timeline shows a May 1, 2027 deadline to accept or decline an offer.',
    publisher: 'U.S. Merchant Marine Academy — Admissions',
    source: 'U.S. Merchant Marine Academy (usmma.edu)',
    sourceUrl: URLS.kingsPointSelection,
    checkedAt: RECHECKED_AT,
    applicableYear: 2027,
    status: 'verified',
  },
];
