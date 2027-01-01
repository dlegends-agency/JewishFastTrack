import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { CONTACT_EMAIL } from '../data/site'
import { pageMeta } from '../data/pageMeta'
import { fastCalendar2027Schema } from '../data/schema'
import './LegalPage.css'
import './CalculatorPage.css'
import './FastCalendar2027Page.css'

type FastKind = 'major' | 'minor'

type FastDay2027 = {
  id: string
  name: string
  hebrewDate: string
  kind: FastKind
  kindLabel: string
  windowText: string
  startDateIso: string
  endDateIso: string
  typicalDuration: string
  metabolicNote: string
  summary: string
  guidePath: string
  guideLabel: string
}

const FAST_DAYS_2027: FastDay2027[] = [
  {
    id: 'taanit-esther',
    name: "Ta'anit Esther (Fast of Esther)",
    hebrewDate: '13 Adar II 5787',
    kind: 'minor',
    kindLabel: 'Dawn-to-Nightfall',
    windowText: 'Mon, Mar 22, 2027 (dawn to nightfall)',
    startDateIso: '2027-03-22',
    endDateIso: '2027-03-22',
    typicalDuration: '~13.5h typical',
    metabolicNote: 'Enters fat-burning range (~12–16h)',
    summary:
      'Observed the day before Purim from dawn until nightfall. Because 5787 is a Jewish leap year, Ta’anit Esther falls in Adar II.',
    guidePath: '/blog/preparing-for-dawn-fasts',
    guideLabel: 'Dawn fast prep guide',
  },
  {
    id: 'taanit-bechorot',
    name: "Ta'anit Bechorot (Fast of the Firstborn)",
    hebrewDate: '14 Nisan 5787',
    kind: 'minor',
    kindLabel: 'Dawn-to-Nightfall',
    windowText: 'Wed, Apr 21, 2027 (dawn to Seder / nightfall)',
    startDateIso: '2027-04-21',
    endDateIso: '2027-04-21',
    typicalDuration: 'Dawn to Seder',
    metabolicNote: 'Many firstborns attend a morning siyum',
    summary:
      'Customary fast for firstborns on Erev Pesach (Passover Eve); traditionally concluded early by participating in a siyum (celebration of completing Torah study).',
    guidePath: '/blog/minor-fasts-calendar',
    guideLabel: 'Minor fasts overview',
  },
  {
    id: '17-tammuz',
    name: '17 Tammuz (Tzom Tammuz)',
    hebrewDate: '17 Tammuz 5787',
    kind: 'minor',
    kindLabel: 'Dawn-to-Nightfall',
    windowText: 'Thu, Jul 22, 2027 (dawn to nightfall)',
    startDateIso: '2027-07-22',
    endDateIso: '2027-07-22',
    typicalDuration: '~15.5h+ summer fast',
    metabolicNote: 'Deep fat-burning; nears ~16h+ in northern latitudes',
    summary:
      'Summer dawn-to-nightfall fast opening the Three Weeks mourning period. Longer northern daylight makes hydration the night before essential.',
    guidePath: '/autophagy-calculator',
    guideLabel: 'Estimate 17 Tammuz window',
  },
  {
    id: 'tisha-bav',
    name: "Tisha B'Av (Ninth of Av)",
    hebrewDate: '9 Av 5787',
    kind: 'major',
    kindLabel: '25-Hour Major Fast',
    windowText: 'Sunset Wed, Aug 11 – nightfall Thu, Aug 12, 2027',
    startDateIso: '2027-08-11',
    endDateIso: '2027-08-12',
    typicalDuration: '~25 hours',
    metabolicNote: 'Reaches estimated autophagy window (16–18h+)',
    summary:
      'Full 25-hour sunset-to-nightfall fast commemorating the destruction of the First and Second Temples.',
    guidePath: '/blog/traveling-on-fast-days',
    guideLabel: 'Travel & nightfall tips',
  },
  {
    id: 'tzom-gedaliah',
    name: 'Tzom Gedaliah (Fast of Gedaliah)',
    hebrewDate: '3 Tishrei 5788',
    kind: 'minor',
    kindLabel: 'Dawn-to-Nightfall',
    windowText: 'Mon, Oct 4, 2027 (dawn to nightfall)',
    startDateIso: '2027-10-04',
    endDateIso: '2027-10-04',
    typicalDuration: '~13h typical',
    metabolicNote: 'Enters fat-burning range (~12–16h)',
    summary:
      'Dawn-to-nightfall fast observed the morning after the two days of Rosh Hashanah 5788 (Sat Oct 2 – Sun Oct 3, 2027).',
    guidePath: '/blog/minor-fasts-calendar',
    guideLabel: 'Minor fasts overview',
  },
  {
    id: 'yom-kippur',
    name: 'Yom Kippur (Day of Atonement)',
    hebrewDate: '10 Tishrei 5788',
    kind: 'major',
    kindLabel: '25-Hour Major Fast',
    windowText: 'Before sunset Sun, Oct 10 – nightfall Mon, Oct 11, 2027',
    startDateIso: '2027-10-10',
    endDateIso: '2027-10-11',
    typicalDuration: '~25 hours',
    metabolicNote: 'Reaches estimated autophagy window (16–18h+)',
    summary:
      'The holiest 25-hour fast of the Jewish year, beginning before sunset on Sunday evening and ending at nightfall on Monday evening.',
    guidePath: '/blog/yom-kippur-autophagy',
    guideLabel: 'Yom Kippur & autophagy',
  },
]

const CALENDAR_FAQS = [
  {
    q: 'Does Asara B’Tevet occur in 2027?',
    a: 'No. Asara B’Tevet (10 Tevet) does not occur during Gregorian calendar year 2027. Because Hebrew year 5787 is a 13-month leap year, 10 Tevet 5787 fell on Sunday, December 20, 2026, and 10 Tevet 5788 falls on Sunday, January 9, 2028.',
  },
  {
    q: 'When are Yom Kippur and Tisha B’Av in 2027?',
    a: "Neither 25-hour fast is postponed for Shabbat in 2027. Tisha B'Av (9 Av 5787) runs from sunset on Wednesday, August 11, 2027, to nightfall on Thursday, August 12, 2027. Yom Kippur (10 Tishrei 5788) runs from before sunset on Sunday, October 10, 2027, to nightfall on Monday, October 11, 2027.",
  },
  {
    q: 'Which 2027 Jewish fasts reach fat burning or autophagy?',
    a: "Using Jewish FastTrack's educational timeline (0–12h glucose/glycogen, 12–16h fat burning, 16–18h+ estimated autophagy), dawn-to-nightfall fasts like Tzom Gedaliah (~13h), Ta'anit Esther (~13.5h), and 17 Tammuz (~15.5h+ in summer) typically reach the fat-burning window, while 25-hour Tisha B'Av and Yom Kippur extend well into the 16–18h+ autophagy estimate. On Ta'anit Bechorot (Apr 21, 2027), many firstborns attend a morning siyum. These estimates are educational only, not medical advice.",
  },
  {
    q: 'How accurate are local fast start and end times?',
    a: 'Exact dawn, sunset, and nightfall times depend on your city, latitude, and community custom. Jewish FastTrack calculates GPS/location-based start and nightfall alerts with a live break-fast countdown, though it is not a halachic authority — always confirm final zmanim with your local synagogue or rabbi.',
  },
]

export default function FastCalendar2027Page() {
  const [filter, setFilter] = useState<'all' | FastKind>('all')

  const visibleFasts =
    filter === 'all'
      ? FAST_DAYS_2027
      : FAST_DAYS_2027.filter((item) => item.kind === filter)

  return (
    <>
      <PageMeta
        title={pageMeta.fastDays2027.title}
        description={pageMeta.fastDays2027.description}
        path={pageMeta.fastDays2027.path}
        jsonLd={fastCalendar2027Schema(FAST_DAYS_2027, CALENDAR_FAQS)}
      />
      <Header />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container calc-hero-copy">
            <span className="section-label">2027 Jewish Calendar (5787–5788)</span>
            <h1>
              2027 Jewish Fast Days Calendar: Know Every Date Before You{' '}
              <span className="calc-cmd">Begin Your Next Fast</span>
            </h1>

            <p className="cal-direct-answer">
              In 2027, six Jewish fast days occur with none postponed for Shabbat:
              Ta&apos;anit Esther (Mon, Mar 22), Ta&apos;anit Bechorot (Wed, Apr 21),
              17 Tammuz (Thu, Jul 22), Tisha B&apos;Av (sunset Wed, Aug 11 to
              nightfall Thu, Aug 12), Tzom Gedaliah (Mon, Oct 4), and Yom Kippur
              (before sunset Sun, Oct 10 to nightfall Mon, Oct 11). Asara B&apos;Tevet
              does not occur in calendar year 2027 because Jewish leap year 5787
              places 10 Tevet 5787 on Dec 20, 2026 and 10 Tevet 5788 on Jan 9, 2028.
            </p>

            <p>
              So, you probably expect another dry date chart, or an app treating
              sacred fasts like a diet trend. It seems like you carry the weight
              of keeping your promise to God and community, not just surviving
              hunger.
            </p>
            <p>
              Look at 2027... and guess what? One leap-year twist drops a
              familiar fast from the Gregorian calendar while giving you a full
              year to lock in exact local times, body milestones, and spiritual
              focus. Picture 17 Tammuz at four in the afternoon: your mouth tastes
              dry and metallic, shoulders ache, sun glares off your desk, and
              the room hums as you watch the clock. Would it be crazy to stop
              guessing?
            </p>
            <p>
              Here is the good news: Jewish FastTrack pairs GPS start and
              nightfall alerts and a live break-fast countdown with an educational
              autophagy timeline, hydration guidance, teshuvah journal, study
              tracker, and tzedakah log. As you{' '}
              <span className="calc-cmd">trust your local alerts</span>, I wonder
              if you&apos;ll <span className="calc-cmd">feel that quiet relief</span>.
              When you <span className="calc-cmd">anchor each hour in purpose</span>,
              some people <span className="calc-cmd">find steady peace</span> the
              moment they prepare.
            </p>
            <p className="calc-bang">Preparation turns hunger into prayer.</p>
          </div>
        </section>

        <section className="container calc-section">
          <div className="cal-stats" aria-label="2027 Fast Days Summary">
            <div className="calc-stat">
              <span>2027 Fast Days</span>
              <strong>6 Fasts</strong>
            </div>
            <div className="calc-stat">
              <span>25-Hour Major Fasts</span>
              <strong>Tisha B&apos;Av &amp; Yom Kippur</strong>
            </div>
            <div className="calc-stat">
              <span>Postponed for Shabbat</span>
              <strong>0 in 2027</strong>
            </div>
            <div className="calc-stat">
              <span>Asara B&apos;Tevet</span>
              <strong>Skips 2027 (Dec &apos;26 / Jan &apos;28)</strong>
            </div>
          </div>

          <div className="cal-toolbar">
            <div>
              <h2 className="cal-heading">All 2027 Jewish Fast Dates (5787–5788)</h2>
              <p className="cal-sub">
                Filter by 25-hour sunset-to-nightfall fasts or dawn-to-nightfall minor fasts.
              </p>
            </div>
            <div className="calc-presets" role="group" aria-label="Filter fast types">
              <button
                type="button"
                className={`calc-preset-btn${filter === 'all' ? ' active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All 2027 Fasts (6)
              </button>
              <button
                type="button"
                className={`calc-preset-btn${filter === 'major' ? ' active' : ''}`}
                onClick={() => setFilter('major')}
              >
                25-Hour Major (2)
              </button>
              <button
                type="button"
                className={`calc-preset-btn${filter === 'minor' ? ' active' : ''}`}
                onClick={() => setFilter('minor')}
              >
                Dawn-to-Nightfall (4)
              </button>
            </div>
          </div>

          <div className="cal-table-wrap">
            <table className="cal-table">
              <thead>
                <tr>
                  <th>Fast Day</th>
                  <th>Hebrew Date</th>
                  <th>2027 Gregorian Window</th>
                  <th>Duration</th>
                  <th>Estimated Metabolic Note</th>
                  <th>Next Step</th>
                </tr>
              </thead>
              <tbody>
                {visibleFasts.map((fast) => (
                  <tr key={fast.id}>
                    <td>
                      <strong className="cal-fast-name">{fast.name}</strong>
                      <span
                        className={`cal-kind-pill cal-kind-pill--${fast.kind}`}
                      >
                        {fast.kindLabel}
                      </span>
                    </td>
                    <td>{fast.hebrewDate}</td>
                    <td>{fast.windowText}</td>
                    <td className="cal-num">{fast.typicalDuration}</td>
                    <td>{fast.metabolicNote}</td>
                    <td>
                      <Link to={fast.guidePath} className="calc-text-link">
                        {fast.guideLabel}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <aside className="cal-callout" aria-label="Asara B'Tevet in 2027">
            <h3>Why isn&apos;t Asara B&apos;Tevet listed in 2027?</h3>
            <p>
              Because Hebrew year <strong>5787</strong> is a 13-month Jewish leap
              year (adding Adar I before Adar II), winter Hebrew dates sit slightly
              earlier at the start of the year and slightly later at the end.
              Asara B&apos;Tevet (10 Tevet 5787) occurred on{' '}
              <strong>Sunday, December 20, 2026</strong>, and the next Asara
              B&apos;Tevet (10 Tevet 5788) falls on{' '}
              <strong>Sunday, January 9, 2028</strong>.
            </p>
          </aside>

          <div className="calc-disclaimer">
            <p>
              <strong>Faith First (Not a Halachic Authority):</strong> Exact
              dawn, candle-lighting, sunset, and nightfall times vary by city,
              elevation, and community custom. Confirm final <em>zmanim</em> and
              fasting obligations with your local rabbi or synagogue.
            </p>
            <p>
              <strong>Science Clear (Not Medical Advice):</strong> Metabolic and
              autophagy timelines (0–12h glucose/glycogen, 12–16h fat burning,
              16–18h+ estimated autophagy) are educational estimates only, not
              medical advice. Consult a physician before fasting if you are
              pregnant, nursing, managing a condition, or taking medication.
            </p>
          </div>

          <div className="calc-below">
            <div>
              <h2 className="section-title">2027 Fast Calendar FAQ</h2>
              <div className="calc-faq-list">
                {CALENDAR_FAQS.map((item) => (
                  <article key={item.q} className="calc-faq-item">
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="calc-cta-box">
              <h2>Preview Every 2027 Fast Before Sunset or Dawn</h2>
              <p>
                You might find yourself{' '}
                <span className="calc-cmd">mapping your next fast</span> in
                seconds — preview your 2027 fasting stages on the free{' '}
                <Link to="/autophagy-calculator" className="calc-text-link">
                  Jewish Fast &amp; Autophagy Calculator
                </Link>
                , or download <strong>Jewish FastTrack</strong> (listed on the
                App Store and Google Play as <em>Jewish Fasting Tracker</em>) for
                GPS start and nightfall alerts, break-fast countdown, AI fasting
                tips, teshuvah journal, study tracker, and tzedakah log. Free to
                download with an optional in-app subscription.
              </p>
              <StoreBadges />
              <div className="calc-cta-links">
                <Link to="/autophagy-calculator" className="calc-text-link">
                  Open: Free Fast &amp; Autophagy Calculator
                </Link>
                <Link to="/blog/preparing-for-dawn-fasts" className="calc-text-link">
                  Read: Preparing for Dawn Fasts
                </Link>
                <Link to="/blog/traveling-on-fast-days" className="calc-text-link">
                  Read: Traveling on Fast Days
                </Link>
                <a href={`mailto:${CONTACT_EMAIL}`} className="calc-text-link">
                  Questions? {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
