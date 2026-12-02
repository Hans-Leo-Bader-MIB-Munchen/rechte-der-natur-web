import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteHeader from "./components/SiteHeader";
import BrandMark from "./components/BrandMark";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const stories = [
  { place: "Spanien", title: "Mar Menor", text: "Eine Lagune mit eigenen Rechten. Der Fall zeigt, wie Rechtsträgerschaft, Vertretung und Institutionen zusammenwirken.", mark: "Wasser", href: "/weltweit#mar-menor" },
  { place: "Aotearoa / Neuseeland", title: "Whanganui", text: "Der Fluss besitzt Rechtspersönlichkeit und eine eigene Vertretungsordnung. So bekommt er eine konkrete Stimme im Recht.", mark: "Fluss", href: "/weltweit#whanganui" },
  { place: "Ecuador", title: "Natur in der Verfassung", text: "Seit 2008 erkennt die Verfassung Rechte der Natur an. Gerichtliche Entscheidungen konkretisieren ihre Wirkung.", mark: "Land", href: "/weltweit#ecuador" },
  { place: "Kolumbien", title: "Vom Río Atrato zum System", text: "Vom einzelnen Gewässer zur institutionellen Entwicklung: Kolumbien zeigt, wie Anerkennung, Vertretung und weitere gesetzliche Schritte aufeinander aufbauen können.", mark: "Gewässer", href: "/weltweit#kolumbien" },
];

const steps = [
  ["01", "Unterstützen", "In Bayern werden weiter Unterstützungsunterschriften für den Zulassungsantrag gesammelt."],
  ["02", "Zulassungsantrag", "Nach der Sammelphase werden die Stimmrechte bestätigt und der Antrag vollständig eingereicht."],
  ["03", "Prüfung und Zulassung", "Anschließend folgen die gesetzlich vorgesehenen Prüfungs- und Zulassungsschritte."],
  ["04", "Volksbegehren", "Mit der Zulassung beginnt die nächste Stufe des direktdemokratischen Verfahrens."],
  ["05", "Volksentscheid", "Am Ende entscheidet die Bevölkerung über die Verfassungsänderung."],
];

const orientations = [
  { icon: "◉", title: "Flüsse anerkennen", text: "Flüsse sind mehr als Ressourcen. Rechte können ihre Eigenbelange rechtlich sichtbar und vertretbar machen.", tone: "water" },
  { icon: "✿", title: "Ökosysteme stärken", text: "Wälder, Moore, Lagunen und andere Ökosysteme brauchen Schutz, Regeneration und eine Stimme in Entscheidungen.", tone: "ecosystem" },
  { icon: "◆", title: "Natur in Entscheidungen einbeziehen", text: "Rechte der Natur verändern nicht nur Begriffe, sondern Verfahren, Institutionen und die Abwägung konkreter Entscheidungen.", tone: "decision" },
];

export default function Home() {
  return (
    <main id="top" className={styles.page}>
      <SiteHeader claimLead="Gib der Natur Recht." claimTrail="Eine Kampagne für die Mitwelt." />

      <section className={styles.perspective}>
        <div className={styles.perspectiveInner}>
          <p className={styles.eyebrow}>Der Perspektivwechsel</p>
          <h1 className={styles.question}>„Was braucht Natur, um zu leben?“</h1>
          <p className={styles.perspectiveText}>Wenn diese Frage im Recht Gewicht bekommt, verändert sich unser Blick auf Flüsse, Wälder und Ökosysteme – und auf die Verantwortung, die wir für unsere gemeinsame Mitwelt tragen.</p>
        </div>
      </section>

      <section className={styles.idea} id="idee">
        <div className={styles.ideaIntro}>
          <p className={styles.label}>Die Idee</p>
          <h2 className={styles.ideaHeadline}><span>Natur hat einen eigenen Wert – und verdient</span><span>eine eigene Stimme im Recht.</span></h2>
          <p className={styles.ideaText}>
            <span>Ein Wald, ein Fluss oder ein Ökosystem hat einen eigenen Wert.</span>
            <span>Dieser Wert kann im Recht eine eigene Stimme bekommen.</span>
            <span><strong>Mitwelt</strong> beschreibt diese gemeinsame Welt, in der Natur um ihrer selbst willen zählt.</span>
          </p>
          <div className={styles.ideaActions}><Link className={styles.button} href="/ueber-uns">Mehr zur Idee</Link></div>
        </div>

        <div className={styles.orientationGrid}>
          {orientations.map((item) => (
            <article className={styles.orientation} key={item.title}>
              <div className={`${styles.orientationIcon} ${styles[item.tone]}`}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.unFeature} aria-labelledby="un-feature-title">
        <div className={styles.unFeatureInner}>
          <p className={styles.label}>Internationaler Austausch · Rückblick</p>
          <h2 id="un-feature-title">Von Bayern zu den Vereinten Nationen – und wie es weitergeht</h2>
          <Link className={styles.unFeatureImageLink} href="/weltweit/un-rueckblick" aria-label="Den Rückblick auf den UN-Dialog 2023 lesen">
            <Image
              src="/images/un-rueckblick/teaser-ohne-emblem.png"
              alt="Artikelgrafik auf Grundlage eines Originalfotos vom UN-Dialog 2023 mit drei Personen, ergänzten Naturmotiven und dem Artikeltitel"
              width={1672}
              height={941}
              sizes="(max-width: 1240px) calc(100vw - 36px), 1240px"
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Link>
          <p className={styles.unFeatureNote}>Artikelgrafik auf Grundlage eines echten Fotos aus dem Bestand des Autors, mit KI weitergestaltet. Keine offizielle Darstellung der Vereinten Nationen.</p>
          <Link className={styles.button} href="/weltweit/un-rueckblick">Den ganzen Artikel lesen →</Link>
        </div>
      </section>

      <section className={styles.stories} id="weltweit">
        <div className={styles.storiesInner}>
          <div className={styles.sectionHead}><p className={styles.label}>Weltweit</p><h2>Vier Blickwinkel. Viele Entwicklungen.</h2><p>Von der Anerkennung über die Vertretung und Institutionen bis zur Wirkung in Entscheidungen: Entwicklungen aus verschiedenen Ländern zeigen, wie Rechte der Natur Gestalt annehmen.</p><Link className={styles.button} href="/weltweit">Mehr zur internationalen Entwicklung</Link></div>
          <div className={styles.storyGrid}>{stories.map(s=><article className={styles.story} key={s.title}><div className={styles.storyVisual}><span>{s.mark}</span></div><div className={styles.storyCopy}><span className={styles.place}>{s.place}</span><h3>{s.title}</h3><p>{s.text}</p><Link className={styles.storyLink} href={s.href}>Mehr erfahren →</Link></div></article>)}</div>
        </div>
      </section>

      <section className={styles.germany} id="deutschland">
        <div><p className={styles.label}>Deutschland</p><h2>Ein Land. 16 Bundesländer. Viele mögliche Wege.</h2><p>Jedes Bundesland hat eigene Regeln für direkte Demokratie. Verfassungen, Verfahren und Fristen prägen den jeweiligen Weg zu einem Volksbegehren für die Rechte der Natur.</p><div className={styles.bayernLinks}><Link className={styles.button} href="/deutschland">Die 16 Bundesländer ansehen</Link><Link className={styles.textLink} href="/volksbegehren">Zur Kampagnenidee →</Link></div></div>
        <div className={styles.sixteen}>16</div>
      </section>

      <section className={styles.bayern}>
        <div className={styles.bayernInner}>
          <div className={styles.bayernTop}>
            <div className={styles.bayernCopy}>
              <p className={styles.label}>Bayern · laufende Sammelphase</p>
              <h2>Bayern sammelt weiter.</h2>
              <p>Für den Zulassungsantrag werden weiter Unterstützungsunterschriften gesammelt. Ziel sind mindestens 250.000 Unterschriften – für Öffentlichkeit, gesellschaftlichen Rückhalt und eine starke Basis für die nächsten Verfahrensstufen.</p>
            </div>
            <figure className={styles.bayernFigure}>
              <div className={styles.bayernPhoto}>
                <img src="/brand/IMG_6256_16zu9.jpg" alt="Hans Leo Bader mit der Frage ‚Was bedeutet Natur für mich?‘ bei einer Sammelaktion für die Rechte der Natur" />
              </div>
              <figcaption>Hans Leo Bader bei einer Sammelaktion für die Rechte der Natur.</figcaption>
            </figure>
          </div>
          <div className={styles.steps}>{steps.map(([num,title,text])=><article className={styles.step} key={num}><span className={styles.stepNum}>{num}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
          <div className={styles.bayernLinks}><Link className={styles.button} href="/volksbegehren/bayern">Zur Bayern-Kampagne</Link><a className={styles.textLink} href="https://gibdernaturrecht.muc-mib.de/unterschriften-sammeln" target="_blank" rel="noreferrer">Unterschriften sammeln →</a></div>
        </div>
      </section>

      <section className={styles.impact} id="vom-recht-zur-wirkung">
        <div className={styles.impactInner}>
          <div className={styles.impactIntro}>
            <p className={styles.label}>Vom Recht zur Wirkung</p>
            <h2>Rechte der Natur sollen nicht erst im Konflikt wirksam werden.</h2>
            <p>Rechte zu formulieren ist ein wichtiger Schritt. Entscheidend ist aber auch, wie ökologische Belange in Verfahren, Institutionen und konkreten Entscheidungen tatsächlich wirksam werden. Deshalb arbeiten wir auf mehreren miteinander verbundenen Ebenen weiter.</p>
          </div>

          <div className={styles.impactGrid}>
            <article className={styles.impactCard}>
              <span className={styles.impactNumber}>01</span>
              <p className={styles.impactKicker}>Volksbegehren</p>
              <h3>Recht weiterentwickeln</h3>
              <p>In den Bundesländern arbeiten Bürgerinnen und Bürger daran, Rechte der Natur demokratisch weiterzuentwickeln und in den jeweiligen Rechtsordnungen zu verankern.</p>
              <div className={styles.impactLinks}>
                <Link className={styles.textLink} href="/deutschland">Zu den 16 Bundesländern →</Link>
                <Link className={styles.impactSecondaryLink} href="/volksbegehren">Mehr zu den Volksbegehren →</Link>
              </div>
            </article>

            <article className={styles.impactCard}>
              <span className={styles.impactNumber}>02</span>
              <p className={styles.impactKicker}>Systemische Rechtsentwicklung</p>
              <h3>Strukturen verstehen</h3>
              <p>An konkreten rechtlichen und institutionellen Fällen untersuchen wir, wo Schutzmechanismen funktionieren, wo sie zu spät greifen und wie Recht, Verfahren, Zuständigkeiten und ökologische Zusammenhänge besser zusammenspielen können.</p>
              <div className={styles.impactCase}>
                <span>Aktuelle Untersuchung · Spree</span>
                <strong>Was bringt Rechtssubjektivität zusätzlich?</strong>
                <p>Die Spree zeigt, warum vorhandener Gewässerschutz die Frage nach eigenen Rechten nicht erledigt – sondern präziser macht.</p>
                <Link href="/aktuelles/spree-eigene-rechte">Zur Spree-Untersuchung →</Link>
              </div>
              <div className={styles.impactLinks}>
                <a className={styles.textLink} href="https://systemische-rechtsentwicklung.de" target="_blank" rel="noreferrer">Systemische Rechtsentwicklung →</a>
              </div>
            </article>

            <article className={styles.impactCard}>
              <span className={styles.impactNumber}>03</span>
              <p className={styles.impactKicker}>ZukunftsCheck</p>
              <h3>Früher prüfen</h3>
              <p>Der ZukunftsCheck setzt vor wesentlichen Festlegungen an. Er hilft, Ausgangslagen, Unterlagen, Rollen, Zuständigkeiten, offene Fragen, Widersprüche und erkennbare Abhängigkeiten strukturiert sichtbar zu machen.</p>
              <p className={styles.impactNote}>Er ersetzt keine Fachplanung oder Entscheidung.</p>
              <span className={styles.impactPending}>Mehr zum ZukunftsCheck · in Vorbereitung</span>
            </article>
          </div>

          <div className={styles.impactChain} aria-label="Wirkungskette">
            <strong>Recht weiterentwickeln</strong><span aria-hidden="true">→</span><strong>Strukturen verstehen</strong><span aria-hidden="true">→</span><strong>Zusammenhänge früher prüfen</strong>
          </div>
          <p className={styles.impactClosing}>Damit ökologische Belange nicht erst sichtbar werden, wenn ein Konflikt bereits entstanden ist.</p>
        </div>
      </section>

      <section className={styles.partners}>
        <div>
          <p className={styles.label}>Bündnispartner & Unterstützer</p>
          <h2>Viele tragen die Volksbegehren mit.</h2>
          <p>Menschen, Organisationen und Initiativen unterstützen die Ziele der Kampagne und machen die Rechte der Natur gemeinsam sichtbar.</p>
        </div>
        <Link className={styles.button} href="/buendnispartner">Galerie ansehen →</Link>
      </section>

      <section className={styles.join}><p className={styles.label}>Mitmachen</p><h2>Rechte der Natur brauchen Menschen.</h2><p>Unterschriften sammeln, juristisch mitprüfen, Kontakte aufbauen, Veranstaltungen organisieren oder die Kampagne sichtbar machen: Aus einer Idee wird Bewegung, wenn Menschen Verantwortung übernehmen.</p><Link className={styles.button} href="/mitmachen">Ich will mitmachen →</Link></section>

      <footer className={styles.footer}><div className={styles.footerIdentity}><BrandMark/><div><strong>Rechte der Natur</strong><small>Kampagne</small></div></div><p>Eine Kampagne für eigene Rechte der Natur und eine andere Beziehung zur Mitwelt.</p><span>Entwurf · Preview</span></footer>
    </main>
  );
}
