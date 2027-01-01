import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { CONTACT_EMAIL } from '../data/site'
import { pageMeta } from '../data/pageMeta'
import { calculatorSchema } from '../data/schema'
import './LegalPage.css'
import './CalculatorPage.css'

type FastPreset = {
  id: string
  name: string
  kind: '25-hour sunset-to-nightfall' | 'Dawn-to-nightfall minor fast'
  defaultDurationHours: number
  defaultStartTime: string
  note: string
}

const FAST_PRESETS: FastPreset[] = [
  {
    id: 'yom-kippur',
    name: 'Yom Kippur (25h)',
    kind: '25-hour sunset-to-nightfall',
    defaultDurationHours: 25,
    defaultStartTime: '18:30',
    note: 'Starts before sunset and ends at nightfall the following evening (~25 hours).',
  },
  {
    id: 'tisha-bav',
    name: "Tisha B'Av (25h)",
    kind: '25-hour sunset-to-nightfall',
    defaultDurationHours: 25,
    defaultStartTime: '19:45',
    note: 'Starts at sunset and runs through nightfall the next evening (~25 hours).',
  },
  {
    id: '17-tammuz',
    name: '17 Tammuz (~15.5h)',
    kind: 'Dawn-to-nightfall minor fast',
    defaultDurationHours: 15.5,
    defaultStartTime: '04:15',
    note: 'Summer dawn-to-nightfall minor fast; often reaches 15+ hours in northern latitudes.',
  },
  {
    id: 'taanit-esther',
    name: "Ta'anit Esther (~13.5h)",
    kind: 'Dawn-to-nightfall minor fast',
    defaultDurationHours: 13.5,
    defaultStartTime: '05:15',
    note: 'Dawn-to-nightfall fast observed the day before Purim.',
  },
  {
    id: 'tzom-gedaliah',
    name: 'Tzom Gedaliah (~13h)',
    kind: 'Dawn-to-nightfall minor fast',
    defaultDurationHours: 13,
    defaultStartTime: '05:30',
    note: 'Dawn-to-nightfall fast observed right after Rosh Hashanah.',
  },
  {
    id: 'asara-btevet',
    name: "Asara B'Tevet (~11.5h)",
    kind: 'Dawn-to-nightfall minor fast',
    defaultDurationHours: 11.5,
    defaultStartTime: '06:00',
    note: 'Winter dawn-to-nightfall fast — typically the shortest fast of the year.',
  },
]

const EXPERIENCE_OFFSET: Record<string, number> = {
  beginner: 1,
  occasional: 0,
  regular: -0.5,
}

const ACTIVITY_OFFSET: Record<string, number> = {
  light: 0.5,
  moderate: 0,
  active: -0.5,
}

const CALCULATOR_FAQS = [
  {
    q: 'How accurate are the fast start and end times in this calculator?',
    a: 'You choose the Jewish fast preset and set your local start time and expected duration so the estimate mirrors your day. Because halachic zmanim vary by city, elevation, and community custom, treat this as a personal planning companion and confirm final candle-lighting, dawn, and nightfall times with your local synagogue or rabbi.',
  },
  {
    q: 'How does the calculator estimate when autophagy starts during a Jewish fast?',
    a: 'It maps general educational ranges — roughly 0 to 12 hours for glucose and glycogen use, 12 to 16 hours for the shift toward fat burning, and 16 to 18+ hours for estimated autophagy activity — nudged slightly by your fasting experience and typical activity level. These timelines are educational estimates only, not medical advice.',
  },
  {
    q: 'What does the Jewish FastTrack mobile app add beyond this web calculator?',
    a: 'The free Jewish FastTrack mobile app (listed as Jewish Fasting Tracker on the App Store and Google Play) adds GPS location-based fast start and nightfall alerts, live break-fast countdowns, AI fasting tips powered by Google Gemini 2.5 Flash, hydration guidance, a teshuvah reflection journal, a study tracker, and a tzedakah log, with an optional in-app subscription for expanded tools.',
  },
]

function formatClockFromStart(startTime: string, offsetHours: number): string {
  const [hStr, mStr] = startTime.split(':')
  const startMinutes = Number(hStr || 0) * 60 + Number(mStr || 0)
  const totalMinutes = Math.round(startMinutes + offsetHours * 60)
  const dayOffset = Math.floor(totalMinutes / 1440)
  const wrapped = ((totalMinutes % 1440) + 1440) % 1440
  const hh24 = Math.floor(wrapped / 60)
  const mm = wrapped % 60
  const period = hh24 >= 12 ? 'PM' : 'AM'
  const hh12 = hh24 % 12 === 0 ? 12 : hh24 % 12
  const dayLabel = dayOffset > 0 ? ` (+${dayOffset}d)` : ''
  return `${hh12}:${String(mm).padStart(2, '0')} ${period}${dayLabel}`
}

function formatHourMark(hours: number): string {
  const whole = Math.floor(hours)
  const mins = Math.round((hours - whole) * 60)
  return mins === 0 ? `${whole}h` : `${whole}h ${mins}m`
}

export default function CalculatorPage() {
  const [presetId, setPresetId] = useState<string>('yom-kippur')
  const [startTime, setStartTime] = useState<string>('18:30')
  const [durationHours, setDurationHours] = useState<number>(25)
  const [experience, setExperience] = useState<string>('occasional')
  const [activity, setActivity] = useState<string>('moderate')

  const preset = FAST_PRESETS.find((item) => item.id === presetId) ?? FAST_PRESETS[0]

  function selectPreset(next: FastPreset) {
    setPresetId(next.id)
    setStartTime(next.defaultStartTime)
    setDurationHours(next.defaultDurationHours)
  }

  const estimate = useMemo(() => {
    const shift =
      (EXPERIENCE_OFFSET[experience] ?? 0) + (ACTIVITY_OFFSET[activity] ?? 0)
    const fatBurnStart = Math.max(10, Math.min(14, 12 + shift * 0.5))
    const autophagyStart = Math.max(14, Math.min(19, 16 + shift))
    const endClock = formatClockFromStart(startTime, durationHours)

    return {
      fatBurnStart,
      autophagyStart,
      endClock,
      fatBurnClock: formatClockFromStart(startTime, fatBurnStart),
      autophagyClock: formatClockFromStart(startTime, autophagyStart),
      reachesFatBurn: durationHours >= fatBurnStart,
      reachesAutophagy: durationHours >= autophagyStart,
      hoursInAutophagy: Math.max(0, Number((durationHours - autophagyStart).toFixed(1))),
    }
  }, [startTime, durationHours, experience, activity])

  return (
    <>
      <PageMeta
        title={pageMeta.calculator.title}
        description={pageMeta.calculator.description}
        path={pageMeta.calculator.path}
        jsonLd={calculatorSchema(CALCULATOR_FAQS)}
      />
      <Header />
      <main className="legal-page">
        <section className="legal-hero">
          <div className="container calc-hero-copy">
            <span className="section-label">Free Jewish Fast Tool</span>
            <h1>
              Enter Every Jewish Fast Prepared:{' '}
              <span className="calc-cmd">Map Your Fast Window</span> From Sunset
              to Autophagy
            </h1>
            <p>
              So, you are probably thinking this is just another generic fasting
              timer that treats Yom Kippur like a trendy diet skip, or ignores
              when dawn and nightfall actually hit your street.
            </p>
            <p>
              It seems like you are tired of waking up on a dawn fast with a
              dry, chalky mouth before noon, listening to the clock tick in a
              quiet kitchen, and feeling that heavy, hollow ache on Yom Kippur
              while wondering if you are only enduring hunger without feeling the
              spiritual purpose or physical clarity you showed up for.
            </p>
            <p>
              Every Jewish fast already has a fixed boundary on the calendar.
              And guess what? Inside that exact 25-hour or dawn-to-nightfall
              window, your body crosses a quiet metabolic threshold between
              hours 12 and 18 that most calendars never show alongside your
              prayer schedule.
            </p>
            <p>
              Picture the warm amber evening light fading across the window
              before Kol Nidrei, or the quiet hush of the synagogue on a minor
              fast. Here is the good news: it is not your fault that mainstream
              fasting apps ignore sunset-to-nightfall custom, though it is your
              responsibility now that you see how both fit together. Would it be
              crazy to see your real fast timeline before hunger even starts?
            </p>
            <p className="calc-bang">Clock-watching ends here.</p>
            <p>
              As you <span className="calc-cmd">enter your fast details below</span>,
              you might find yourself breathing a little deeper as both
              nightfall and your body&apos;s estimated cleanup window click into
              place.
            </p>
          </div>
        </section>

        <section className="container calc-section">
          <div className="calc-grid">
            <div className="calc-card">
              <h2>1. Choose Your Fast Day</h2>
              <p className="calc-card-sub">
                Select a major 25-hour fast or a minor dawn-to-nightfall fast,
                then match your local start time and length.
              </p>

              <div className="calc-presets" role="group" aria-label="Jewish fast presets">
                {FAST_PRESETS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`calc-preset-btn${preset.id === item.id ? ' active' : ''}`}
                    onClick={() => selectPreset(item)}
                    aria-pressed={preset.id === item.id}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              <div className="calc-field-group">
                <div className="calc-row-2">
                  <label className="calc-field">
                    Local Fast Start Time
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value || '18:30')}
                    />
                  </label>

                  <label className="calc-field">
                    Fast Duration (hours)
                    <input
                      type="number"
                      min={8}
                      max={30}
                      step={0.5}
                      value={durationHours}
                      onChange={(e) => {
                        const val = Number(e.target.value)
                        if (!Number.isNaN(val)) {
                          setDurationHours(Math.max(8, Math.min(30, val)))
                        }
                      }}
                    />
                  </label>
                </div>

                <div className="calc-row-2">
                  <label className="calc-field">
                    Fasting Experience
                    <select
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                    >
                      <option value="beginner">New to longer fasts</option>
                      <option value="occasional">A few fasts per year</option>
                      <option value="regular">Fast regularly</option>
                    </select>
                  </label>

                  <label className="calc-field">
                    Typical Activity Level
                    <select
                      value={activity}
                      onChange={(e) => setActivity(e.target.value)}
                    >
                      <option value="light">Mostly restful / seated</option>
                      <option value="moderate">Moderate daily movement</option>
                      <option value="active">Active / on your feet</option>
                    </select>
                  </label>
                </div>

                <p className="calc-card-sub" style={{ marginBottom: 0 }}>
                  <strong>{preset.name}:</strong> {preset.note}
                </p>
              </div>
            </div>

            <div className="calc-card" aria-live="polite">
              <h2>2. Your Estimated Fast &amp; Autophagy Timeline</h2>
              <p className="calc-card-sub">
                You might find yourself exhaling the moment you{' '}
                <span className="calc-cmd">see your metabolic phases</span>{' '}
                lined up against nightfall.
              </p>

              <div className="calc-summary-banner">
                <div className="calc-stat">
                  <span>Break-fast</span>
                  <strong>{estimate.endClock}</strong>
                </div>
                <div className="calc-stat">
                  <span>Est. Autophagy</span>
                  <strong>
                    {estimate.reachesAutophagy
                      ? `~${formatHourMark(estimate.autophagyStart)}`
                      : 'Not reached'}
                  </strong>
                </div>
                <div className="calc-stat">
                  <span>Cleanup Window</span>
                  <strong>
                    {estimate.reachesAutophagy
                      ? `~${estimate.hoursInAutophagy}h`
                      : '0h (under threshold)'}
                  </strong>
                </div>
              </div>

              <div className="calc-phases">
                <article className="calc-phase calc-phase--reached">
                  <div className="calc-phase-head">
                    <h3>Phase 1: Glucose &amp; Glycogen</h3>
                    <span className="calc-phase-badge">
                      0h – {formatHourMark(estimate.fatBurnStart)}
                    </span>
                  </div>
                  <p>
                    Your body draws primarily on stored sugar from your
                    pre-fast meal. Early hunger waves are usually mealtime
                    habit, not physical depletion.
                  </p>
                </article>

                <article
                  className={`calc-phase${estimate.reachesFatBurn ? ' calc-phase--reached' : ''}`}
                >
                  <div className="calc-phase-head">
                    <h3>Phase 2: Fat-Burning Shift</h3>
                    <span className="calc-phase-badge">
                      {estimate.reachesFatBurn
                        ? `Est. ${estimate.fatBurnClock} (~${formatHourMark(estimate.fatBurnStart)})`
                        : `Starts ~${formatHourMark(estimate.fatBurnStart)}`}
                    </span>
                  </div>
                  <p>
                    As stored glycogen dips, your body shifts toward fat for
                    steady fuel. Longer dawn fasts like 17 Tammuz and 25-hour
                    fasts reach this shift well before nightfall.
                  </p>
                </article>

                <article
                  className={`calc-phase${estimate.reachesAutophagy ? ' calc-phase--reached' : ''}`}
                >
                  <div className="calc-phase-head">
                    <h3>Phase 3: Estimated Autophagy Window</h3>
                    <span className="calc-phase-badge">
                      {estimate.reachesAutophagy
                        ? `Est. ${estimate.autophagyClock} (~${formatHourMark(estimate.autophagyStart)}+)`
                        : `After ~${formatHourMark(estimate.autophagyStart)}`}
                    </span>
                  </div>
                  <p>
                    {estimate.reachesAutophagy
                      ? `That quiet threshold between hours 12 and 18 lines up around ${estimate.autophagyClock} — giving your fast an estimated ~${estimate.hoursInAutophagy} hours in cellular cleanup before nightfall.`
                      : `A ${durationHours}-hour minor fast typically ends before the ~${formatHourMark(estimate.autophagyStart)} autophagy threshold, while still entering fat-burning and supporting spiritual discipline.`}
                  </p>
                </article>
              </div>

              <div className="calc-disclaimer">
                <p>
                  <strong>Faith First (Not a Halachic Authority):</strong>{' '}
                  Exact start and nightfall times depend on your city, elevation,
                  and community custom. Always confirm final{' '}
                  <em>zmanim</em> with your local synagogue or rabbi.
                </p>
                <p>
                  <strong>Science Clear (Not Medical Advice):</strong>{' '}
                  Metabolic and autophagy windows are educational estimates
                  only, not medical advice or a diagnostic reading. Consult a
                  physician before fasting if you are pregnant, nursing, managing
                  a condition, or taking medication.
                </p>
              </div>
            </div>
          </div>

          <div className="calc-below">
            <div>
              <h2 className="section-title">Calculator FAQ</h2>
              <div className="calc-faq-list">
                {CALCULATOR_FAQS.map((item) => (
                  <article key={item.q} className="calc-faq-item">
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="calc-cta-box">
              <h2>Stop Guessing Through Every Fast Day</h2>
              <p>
                That quiet shift between hours 12 and 18 is what ends the
                clock-watching. Would it be crazy to keep your location-based
                break-fast countdown, hydration guidance, teshuvah reflection
                journal, study tracker, and tzedakah log in one calm place?
              </p>
              <p>
                Don&apos;t{' '}
                <span className="calc-cmd">walk into your next fast blind</span>.
                I wonder if you&apos;ll{' '}
                <span className="calc-cmd">download Jewish FastTrack free</span>{' '}
                today on the App Store or Google Play (listed as{' '}
                <em>Jewish Fasting Tracker</em>, free to download with an
                optional in-app subscription) and keep faith first and science
                clear.
              </p>
              <StoreBadges />
              <div className="calc-cta-links">
                <Link to="/fast-days-2027" className="calc-text-link">
                  View: 2027 Jewish Fast Days Calendar
                </Link>
                <Link to="/blog/yom-kippur-autophagy" className="calc-text-link">
                  Read: Yom Kippur &amp; Autophagy Guide
                </Link>
                <Link to="/blog/minor-fasts-calendar" className="calc-text-link">
                  Read: Minor Fasts Calendar Guide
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
