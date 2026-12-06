import { BrandLogo } from '../components/BrandLogo'
import { GitHubIcon } from 'nextra/icons'
import Link from 'next/link'
import { LinkArrow } from '../components/LinkArrow'
import { PhoneFrame } from '../components/media'
export default function Home() {
  return (
    <div className="home">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="home-nav">
        <Link className="wordmark" href="/">
          <BrandLogo tone="dark" />
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/getting-started/">Documentation</Link>
          <Link href="/methods/">Methods</Link>
          <a className="github-link" href="https://github.com/sleepywear" aria-label="GitHub">
            <GitHubIcon aria-hidden="true" focusable="false" />
            <span className="link-label">GitHub</span>
          </a>
        </nav>
      </header>
      <main id="main" data-pagefind-body>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> NO ACCOUNT. NO CLOUD OF OURS.
            </p>
            <h1>
              Your ring,
              <br />
              <em>your data.</em>
            </h1>
            <p className="hero-description">
              sleepywear is an iPhone app that pairs with an Oura ring and reads it straight over
              Bluetooth. Sleep, heart and activity, worked out on the phone from what the ring
              records. The pairing key lives in your iCloud Keychain; your data stays on your iPhone
              and, if you want, in your own iCloud.
            </p>
            <div className="actions">
              <Link className="button primary" href="/getting-started/">
                Get started <LinkArrow />
              </Link>
              <Link className="button secondary" href="/guide/">
                Tour the app <LinkArrow />
              </Link>
            </div>
            <p className="hero-note">
              Open source · AGPL-3.0 · Sibling of{' '}
              <a href="https://sleepypod.github.io/">sleepypod</a> · Not affiliated with Oura
            </p>
          </div>
          <div className="hero-media hero-phones">
            <PhoneFrame
              tone="dark"
              src="/media/ios-sleep"
              alt="sleepywear Sleep tab: last night's time asleep, score and the ring's sleep stages"
            />
            <PhoneFrame
              tone="dark"
              src="/media/ios-heart"
              alt="sleepywear Heart tab: latest heart rate and the hourly range over the last 24 hours"
            />
          </div>
        </section>
        <div className="principles">
          <div>
            <span>01 / DIRECT</span>
            <p>Bluetooth from ring to iPhone.</p>
          </div>
          <div>
            <span>02 / PRIVATE</span>
            <p>No account. No server.</p>
          </div>
          <div>
            <span>03 / CITED</span>
            <p>Every figure has a source.</p>
          </div>
        </div>
        <section className="ecosystem" aria-labelledby="tabs-heading">
          <div className="section-heading">
            <p className="eyebrow">FOUR TABS</p>
            <h2 id="tabs-heading">Everything the ring knows, on your phone.</h2>
            <p>
              Screenshots from the app&apos;s sample-data mode, the same screens a paired ring fills
              in.
            </p>
          </div>
          <div className="phone-row">
            <PhoneFrame
              tone="dark"
              src="/media/ios-sleep-bottom"
              alt="Sleep tab, further down: blood oxygen, breathing and skin temperature lanes, movement, and how estimated stages compare with the ring's"
              caption="Sleep: stages, vitals through the night, movement."
            />
            <PhoneFrame
              tone="dark"
              src="/media/ios-heart-bottom"
              alt="Heart tab, further down: the pulse waveform card and nightly resting heart rate and HRV trends"
              caption="Heart: 24-hour vitals, pulse waveform, nightly trends."
            />
            <PhoneFrame
              tone="dark"
              src="/media/ios-activity"
              alt="Activity tab: estimated steps today, active and total energy, and intensity through the day"
              caption="Activity: steps, energy and intensity."
            />
            <PhoneFrame
              tone="dark"
              src="/media/ios-ring"
              alt="Ring tab: the sample ring, Sync now, and the battery chart"
              caption="Ring: sync, battery, measurements, raw data."
            />
          </div>
          <div className="product-grid">
            <Link className="product-card" href="/guide/sleep/">
              <span className="card-number">01 — NIGHTS</span>
              <h3>
                Sleep <LinkArrow />
              </h3>
              <p>
                Each night&apos;s time asleep, the ring&apos;s stages, and heart rate, HRV, blood
                oxygen, breathing and skin temperature through the night. Nights the ring
                didn&apos;t stage are estimated by rules or a stage model, and labelled as such.
              </p>
              <span className="card-link">Read the Sleep guide</span>
            </Link>
            <Link className="product-card" href="/guide/heart/">
              <span className="card-number">02 — DAYS</span>
              <h3>
                Heart <LinkArrow />
              </h3>
              <p>
                The latest reading, each hour&apos;s range, the last day&apos;s vitals, the raw
                pulse waveform drawn as overlaid beats with their average, and nightly resting heart
                rate and HRV.
              </p>
              <span className="card-link">Read the Heart guide</span>
            </Link>
            <Link className="product-card" href="/guide/your-data/">
              <span className="card-number">03 — YOURS</span>
              <h3>
                Your data, in files <LinkArrow />
              </h3>
              <p>
                Back the database up to your private iCloud, keep a folder of SQLite and CSV files
                in iCloud Drive for other apps to read, or export every raw event the ring sent.
              </p>
              <span className="card-link">Where your data lives</span>
            </Link>
            <Link className="product-card" href="/methods/">
              <span className="card-number">04 — EVIDENCE</span>
              <h3>
                Methods and sources <LinkArrow />
              </h3>
              <p>
                Resting heart rate, blood oxygen, breathing, steps, energy and the pulse waveform
                are each worked out by a published method, and the app links the papers.
              </p>
              <span className="card-link">Read the methods</span>
            </Link>
          </div>
          <div className="build-invitation">
            <div>
              <p className="eyebrow">BUILD ON IT</p>
              <h3>SwiftUI on top, Rust underneath.</h3>
              <p>
                The ring protocol, sync and summaries come from open_oura and open_health (MIT), by
                way of a small Rust crate, sleepywear-core, that the app links through UniFFI.
              </p>
            </div>
            <div className="integration-links">
              <Link href="/developers/architecture/">
                Architecture <LinkArrow />
              </Link>
              <Link href="/developers/export-formats/">
                Export file formats <LinkArrow />
              </Link>
              <Link href="/developers/building/">
                Build from source <LinkArrow />
              </Link>
            </div>
          </div>
        </section>
        <section className="start-section">
          <p className="eyebrow">TONIGHT&apos;S NIGHT STARTS HERE</p>
          <h2>Bring your ring home.</h2>
          <p>
            Build the app, pair your ring, or look around with sample data first. No ring needed for
            that.
          </p>
          <Link className="button primary" href="/getting-started/">
            Get started <LinkArrow />
          </Link>
          <div className="quick-links">
            <Link href="/guide/pairing/">Pairing</Link>
            <Link href="/privacy/">Privacy</Link>
            <Link href="/developers/">Developer reference</Link>
            <Link href="/about/">About the project</Link>
          </div>
        </section>
      </main>
      <footer className="home-footer">
        <Link className="wordmark" href="/">
          <BrandLogo tone="dark" />
        </Link>
        <p>
          Independent, open-source software for the Oura ring.
          <br />
          Not affiliated with Oura. Oura is a trademark of Oura Health Oy.
        </p>
        <nav className="footer-links" aria-label="Community">
          <a href="https://github.com/sleepywear">
            Made in the open <LinkArrow direction="external" />
          </a>
          <a href="https://sleepypod.github.io/">
            Sibling project: sleepypod <LinkArrow direction="external" />
          </a>
          <Link href="/privacy/">Privacy</Link>
        </nav>
      </footer>
    </div>
  )
}
