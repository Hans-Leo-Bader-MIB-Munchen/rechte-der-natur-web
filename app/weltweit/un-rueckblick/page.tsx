import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteHeader from "../../components/SiteHeader";
const articleTitle = "Von Bayern zu den Vereinten Nationen – und wie es weitergeht";
const articleDescription = "Ein persönlicher Rückblick auf den UN-Dialog 2023, den Besuch in Tamaqua und die nächsten Schritte für Rechte der Natur in Bayern.";
const articleUrl = "https://rechtedernatur.de/weltweit/un-rueckblick";
const articleImage = "/images/un-rueckblick/un-dialog-brandl.jpg";
export const metadata: Metadata = {
  title: articleTitle,
  description: articleDescription,
  alternates: { canonical: articleUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: articleTitle,
    description: articleDescription,
    type: "article",
    url: articleUrl,
    siteName: "Rechte der Natur",
    images: [{ url: articleImage, width: 1600, height: 903, alt: "Hans Leo Bader beim UN-Dialog „Harmony with Nature“ 2023. Foto: Harald Brandl." }],
  },
  twitter: { card: "summary_large_image", title: articleTitle, description: articleDescription, images: [articleImage] },
};
export default function UnRueckblick() { return (<main><SiteHeader section="Weltweit" claimLead="Rechte der Natur" claimTrail="Internationaler Austausch" /><article style={{maxWidth:"760px",margin:"0 auto",padding:"3rem 1.25rem",lineHeight:1.75,overflowWrap:"anywhere"}}><Link href="/weltweit">← Weltweit</Link><h1>Von Bayern zu den Vereinten Nationen – und wie es weitergeht</h1><p>Hans Leo Bader</p><figure style={{margin:"2rem 0"}}><Image src="/images/un-rueckblick/un-dialog-brandl.jpg" width={1600} height={903} alt="Hans Leo Bader beim UN-Dialog „Harmony with Nature“, New York, 24. April 2023. Foto: Harald Brandl." sizes="(max-width: 760px) calc(100vw - 40px), 760px" style={{width:"100%",height:"auto",display:"block"}} /><figcaption style={{fontSize:"0.9rem",lineHeight:1.5,marginTop:"0.5rem",color:"#555"}}>Hans Leo Bader beim UN-Dialog „Harmony with Nature“, New York, 24. April 2023. Foto: Harald Brandl.</figcaption></figure>
<p>Was 2017 mit der Idee begann, die Rechte der Natur in der Bayerischen Verfassung zu verankern, führte mich im April 2023 bis zu den Vereinten Nationen nach New York. In diesen sechs Jahren entwickelte sich aus einer bayerischen Initiative ein Austausch mit Menschen aus unterschiedlichen Teilen der Welt, die sich mit einer gemeinsamen Frage beschäftigen: Wie können wir unser Zusammenleben so gestalten, dass auch die natürliche Mitwelt mit ihren eigenen Rechten berücksichtigt wird? Eine besondere Station auf dieser Reise war die kleine Stadt Tamaqua in Pennsylvania.</p>
<h2 style={{marginTop:"2rem"}}>Tamaqua: Ein frühes Beispiel aus den USA</h2>
<p>Vor dem UN-Dialog besuchten wir Ben Price in Tamaqua, Pennsylvania. Die Gemeinde gilt als erste US-amerikanische Kommune, die 2006 Rechte der Natur in einer kommunalen Verordnung verankerte. Anlass war die Ausbringung von Klärschlamm. Die Verordnung Nr. 612 schützte natürliche Gemeinschaften und Ökosysteme vor Schädigungen durch Unternehmen. <sup><a id="ref-1-1" href="#note-1">[{1}]</a></sup></p>
<figure style={{margin:"2rem 0"}}><Image src="/images/un-rueckblick/tamaqua-brandl.jpg" width={1536} height={717} alt="Besuch bei Ben Price in Tamaqua, Pennsylvania, April 2023. Foto: Harald Brandl." sizes="(max-width: 760px) calc(100vw - 40px), 760px" style={{width:"100%",height:"auto",display:"block"}} /><figcaption style={{fontSize:"0.9rem",lineHeight:1.5,marginTop:"0.5rem",color:"#555"}}>Besuch bei Ben Price in Tamaqua, Pennsylvania, April 2023. Foto: Harald Brandl.</figcaption></figure>
<p>Von Tamaqua führte unsere Reise nach New York zum UN-Dialog anlässlich des International Mother Earth Day. Am 24. April 2023 brachte ich dort unsere Perspektive in den Dialog „Harmony with Nature“ ein. <sup><a id="ref-2-1" href="#note-2">[{2}]</a></sup></p>
<p>Dort trafen unterschiedliche rechtliche Traditionen und Erfahrungen aufeinander.</p>
<p>Für unsere Arbeit in Bayern war dieser Austausch eine Gelegenheit, von anderen Initiativen zu lernen, ohne deren Rechtsmodelle unmittelbar zu übernehmen.</p>
<figure style={{margin:"2rem 0"}}><Image src="/images/un-rueckblick/mother-earth-day-ohne-emblem.png" width={968} height={1625} alt="International Mother Earth Day 2023 – neu gestaltete Rückblickgrafik auf Grundlage der Veranstaltungsgrafik aus dem Bestand des Autors; mit KI weitergestaltet." sizes="(max-width: 760px) calc(100vw - 40px), 760px" style={{width:"100%",height:"auto",display:"block"}} /><figcaption style={{fontSize:"0.9rem",lineHeight:1.5,marginTop:"0.5rem",color:"#555"}}>International Mother Earth Day 2023 – neu gestaltete Rückblickgrafik auf Grundlage der Veranstaltungsgrafik aus dem Bestand des Autors; mit KI weitergestaltet.</figcaption></figure>
<h2 style={{marginTop:"2rem"}}>Begegnungen, die über Ländergrenzen hinausreichen</h2>
<p>Zu den Menschen, denen ich damals und im weiteren Verlauf begegnete, gehören Annette Lytzen und Ben Price sowie die Niederländerin Jessica den Outer. Sie alle engagieren sich auf unterschiedliche Weise für die Rechte der Natur.</p>
<p>Der Wert solcher Kontakte liegt im Austausch konkreter Erfahrungen: Welche rechtlichen Ansätze wurden erprobt, welche Schwierigkeiten traten auf und welche Fragen bleiben offen?</p>
<figure style={{margin:"2rem 0"}}><Image src="/images/un-rueckblick/lytzen-den-outer.jpg" width={717} height={1536} alt="Hans Leo Bader mit Annette Lytzen und Jessica den Outer, New York, 24. April 2023. Foto aus dem Bestand des Autors." sizes="(max-width: 760px) calc(100vw - 40px), 760px" style={{width:"100%",height:"auto",display:"block"}} /><figcaption style={{fontSize:"0.9rem",lineHeight:1.5,marginTop:"0.5rem",color:"#555"}}>Hans Leo Bader mit Annette Lytzen und Jessica den Outer, New York, 24. April 2023. Foto aus dem Bestand des Autors.</figcaption></figure>
<h2 style={{marginTop:"2rem"}}>Unsere Initiative im Bericht des UN-Generalsekretärs</h2>
<p>Was von diesem Austausch in einem offiziellen UN-Dokument festgehalten wurde, lässt sich im Bericht „Harmony with Nature“ vom 29. Juli 2024 nachvollziehen.</p>
<p>Im Bericht wird meine Mitwirkung an einem Panel zur möglichen Ausgestaltung einer Earth Assembly festgehalten – eines vorgeschlagenen hochrangigen UN-Treffens, das die Erde in den Mittelpunkt stellt. Auch Elena Ewering von der Universität Kassel gehörte dem Panel an. <sup><a id="ref-3-1" href="#note-3">[{3}]</a></sup> Der Bericht beschreibt außerdem die Zusammenarbeit unserer bayerischen Bürgerinitiative mit der Universität Kassel ab dem vierten Quartal 2023 und nennt weitere Hochschulen, Einrichtungen sowie das deutsche Netzwerk Rechte der Natur. <sup><a id="ref-4-1" href="#note-4">[{4}]</a></sup></p>
<p>Auch die niederländische Rights of Nature Foundation findet darin Erwähnung. <sup><a id="ref-5-1" href="#note-5">[{5}]</a></sup></p>
<p>Dass diese Beiträge und Kooperationen in einem UN-Bericht festgehalten wurden, zeigt, wie weit der internationale Austausch inzwischen reichte.</p>
<h2 style={{marginTop:"2rem"}}>Von der Vision zur rechtlichen Praxis</h2>
<p>In meinem Redemanuskript für den UN-Dialog 2023 ging es mir bereits um die Frage, wie Rechte der Natur praktisch wirksam werden können. <sup><a id="ref-2-2" href="#note-2">[{2}]</a></sup></p>
<p>Dazu gehört für mich, rechtliche, wirtschaftliche und gesellschaftliche Entscheidungen an den natürlichen Lebensgrundlagen auszurichten. Wissenschaftliche Begleitung und der Austausch zwischen Wissenschaft, Politik und Zivilgesellschaft sind dafür wesentlich. Auch im UN-Bericht findet dieser Gedanke seinen Niederschlag. <sup><a id="ref-6-1" href="#note-6">[{6}]</a></sup></p>
<p>Wer berücksichtigt die Interessen eines Ökosystems, bevor über einen Eingriff entschieden wird? Wie lassen sich seine ökologischen Funktionen angemessen erfassen? Wie können wir verhindern, dass Schäden entstehen, deren Folgen später kaum noch rückgängig gemacht werden können?</p>
<p>Diese Fragen stehen heute im Mittelpunkt meiner eigenständigen Arbeit zur Systemischen Rechtsentwicklung (SRE).</p>
<p>Dabei geht es beispielsweise darum, die ökologischen Funktionen eines betroffenen Ökosystems bereits vor einer behördlichen Entscheidung zu erfassen und in die Entscheidung einzubeziehen.</p>
<p>Die Anerkennung eigener Rechte und ihre praktische Umsetzung sind zwei unterschiedliche Aufgaben. Eine Rechtsnorm allein gewährleistet noch nicht, dass ökologische Funktionen tatsächlich erhalten bleiben.</p>
<h2 style={{marginTop:"2rem"}}>Die Geschichte geht weiter</h2>
<p>Der internationale Austausch hilft, unterschiedliche Erfahrungen einzuordnen, ohne dass alle Initiativen denselben rechtlichen Weg verfolgen müssen.</p>
<p>Diese Arbeit benötigt Zeit, fachliche Sorgfalt, internationale Zusammenarbeit und auch finanzielle Ressourcen.</p>
<p>Wer die eigenständige Arbeit der Systemischen Rechtsentwicklung unterstützen möchte, findet Informationen unter <a href="https://www.systemische-rechtsentwicklung.de/unterstuetzen">systemische-rechtsentwicklung.de/unterstuetzen</a>. Die finanzielle Abwicklung erfolgt über mein Unternehmen Media International Bader (MIB); die Unterstützung richtet sich an die SRE, nicht an das Volksbegehren.</p>
<p>Was 2017 in Bayern begann, ist heute Teil eines internationalen Austauschs. Die entscheidende Aufgabe bleibt, daraus wirksame rechtliche Praxis zu entwickeln.</p>
<p>Daran arbeite ich weiter.</p><figure style={{margin:"2rem 0"}}><Image src="/images/un-rueckblick/ewering-brandl.jpg" width={1536} height={717} alt="Hans Leo Bader mit Elena Ewering und Harald Brandl, New York, 24. April 2023. Foto aus dem Bestand des Autors." sizes="(max-width: 760px) calc(100vw - 40px), 760px" style={{width:"100%",height:"auto",display:"block"}} /><figcaption style={{fontSize:"0.9rem",lineHeight:1.5,marginTop:"0.5rem",color:"#555"}}>Hans Leo Bader mit Elena Ewering und Harald Brandl, New York, 24. April 2023. Foto aus dem Bestand des Autors.</figcaption></figure>
<h2>Quellen und Anmerkungen</h2><ol><li id="note-1">Tamaqua Borough, Ordinance No. 612 (2006), § 7.6: <a href="https://www.qmul.ac.uk/decentering-human/media/law/docs/research/Tamaqua-Ordinance-RoN---2006---USA-.pdf">Originalquelle</a> (erneuter Direktabruf offen). Die heutige Rechtswirkung der Verordnung wurde nicht untersucht. <a href="#ref-1-1" aria-label="Zur Textstelle 1.1">↩</a></li>
<li id="note-2">Redemanuskript, 24. April 2023: <a href="https://files.harmonywithnatureun.org/uploads/upload1364.pdf">Originalquelle</a> (direkter Abruf noch offen). <a href="#ref-2-1" aria-label="Zur Textstelle 2.1">↩1</a> <a href="#ref-2-2" aria-label="Zur Textstelle 2.2">↩2</a></li>
<li id="note-3">UN A/79/253, 29. Juli 2024, Abs. 7: <a href="https://docs.un.org/en/A/79/253">Originalquelle</a> <a href="#ref-3-1" aria-label="Zur Textstelle 3.1">↩</a></li>
<li id="note-4">UN A/79/253, 29. Juli 2024, Abs. 28: <a href="https://docs.un.org/en/A/79/253">Originalquelle</a> <a href="#ref-4-1" aria-label="Zur Textstelle 4.1">↩</a></li>
<li id="note-5">UN A/79/253, 29. Juli 2024, Abs. 31: <a href="https://docs.un.org/en/A/79/253">Originalquelle</a> <a href="#ref-5-1" aria-label="Zur Textstelle 5.1">↩</a></li>
<li id="note-6">UN A/79/253, 29. Juli 2024, Abs. 16: <a href="https://docs.un.org/en/A/79/253">Originalquelle</a> <a href="#ref-6-1" aria-label="Zur Textstelle 6.1">↩</a></li></ol><h2>Lizenzhinweis</h2><p>Der Text dieses Beitrags steht unter der Lizenz Creative Commons Namensnennung – Nicht kommerziell – Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-NC-SA 4.0). Die Bildrechte sind davon getrennt zu betrachten.</p><p>Struktur und Teile der Formulierung dieses Textes wurden mithilfe von KI (GPT, OpenAI) entwickelt. Inhaltliche Verantwortung: Hans Leo Bader.</p></article></main>); }
