// Texte der Leistungsseiten. Entwurf – ärztlich und rechtlich zu prüfen.
export interface Service {
  slug: string;
  title: string;
  teaser: string;
  intro: string;
  reasons: string[];
  approach: string;
  note: string;
  image?: { name: string; alt: string; height: number; width?: number; photo?: boolean; caption?: string };
}

export const services: Service[] = [
  {
    slug: 'muskuloskeletale-probleme',
    image: { name: 'untersuchung-knie', width: 930, height: 814, photo: true, alt: 'Ärztliche Untersuchung eines Kniegelenks an einem sitzenden Patienten.' },
    title: 'Muskuloskeletale Probleme',
    teaser: 'Wir kümmern uns um Beschwerden an Rücken, Gelenken, Muskeln und Sehnen.',
    intro: 'Wenn eine Bewegung schmerzt oder nicht mehr wie gewohnt gelingt, suchen wir zuerst nach der Ursache und planen danach die Behandlung.',
    reasons: ['Schmerzen an Rücken oder Nacken', 'Beschwerden an Schulter, Hüfte oder Knie', 'Gereizte Muskeln und Sehnen', 'Anhaltende Probleme nach einer versorgten Verletzung'],
    approach: 'Sie schildern, wann und wobei die Beschwerden auftreten. Wir untersuchen Sie, sehen Ihre Vorbefunde durch und nutzen bei Bedarf den Ultraschall, auch während Sie das Gelenk bewegen.',
    note: 'Bringen Sie vorhandene Arztbriefe und Aufnahmen zum Termin mit. Ob weitere Bildgebung nötig ist, entscheiden wir nach der Untersuchung.',
  },
  {
    slug: 'arthrose',
    image: { name: 'arthrose', height: 796, alt: 'Vergleich zweier Kniegelenke: links glatter Gelenkknorpel und Meniskus, rechts Arthrose mit Knorpelschäden und Rissen, Knochensporn und verengtem Gelenkspalt.' },
    title: 'Arthrose',
    teaser: 'Konservative Therapiemaßnahmen bei Gelenkbeschwerden.',
    intro: 'Bei Arthrose verändert sich vor allem der Gelenkknorpel. Unser Ziel ist, Beschwerden zu lindern und Beweglichkeit zu erhalten.',
    reasons: ['Steifigkeit nach Ruhephasen', 'Schmerzen unter Belastung', 'Nachlassende Beweglichkeit an Knie, Hüfte, Hand oder Schulter'],
    approach: 'Grundlage ist Bewegung in passender Dosierung, oft mit Physiotherapie. Je nach Befund kommen Medikamente oder eine Injektion unter Ultraschallsicht hinzu.',
    note: 'Zu Hyaluronsäure und PRP ist die Studienlage je nach Gelenk und Stadium uneinheitlich. Eine Operation wird Thema, wenn die konservative Behandlung nicht ausreicht.',
  },
  {
    slug: 'osteoporose',
    image: { name: 'osteoporose', height: 660, alt: 'Oberes Ende des Oberschenkelknochens im Schnitt in drei Stadien: Das innere Knochengerüst wird von links nach rechts lockerer.' },
    title: 'Osteoporose',
    teaser: 'Abklärung Ihres Frakturrisikos, individualisierte Therapie und Vorsorge.',
    intro: 'Osteoporose bleibt oft lange unbemerkt. Eine rechtzeitige Einschätzung hilft, Knochenbrüchen vorzubeugen.',
    reasons: ['Knochenbruch bei geringem Anlass', 'Abnahme der Körpergröße oder neue Rückenschmerzen', 'Längere Einnahme von Cortison', 'Höheres Lebensalter oder weitere Risikoerkrankungen'],
    approach: 'Wir erfassen Ihre Vorgeschichte und Ihr Sturzrisiko, ergänzt durch Laborwerte und eine Knochendichtemessung (DXA), wenn dies sinnvoll ist. Daraus leiten wir Training, Ernährungsempfehlungen und bei erhöhtem Risiko eine medikamentöse Therapie ab.',
    note: 'Die Knochendichte ist nur ein Teil des Bildes. Nutzen und Nebenwirkungen von Medikamenten besprechen wir vor Beginn, den Verlauf kontrollieren wir.',
  },
  {
    slug: 'ultraschallgesteuerte-injektionen',
    image: { name: 'us-injektion', width: 1024, height: 1024, photo: true, caption: 'Symbolbild, KI-generiert', alt: 'Injektion am Knie unter Ultraschallkontrolle.' },
    title: 'Ultraschallgesteuerte Injektionen',
    teaser: 'Injektionen an Gelenke, Schleimbeutel, Sehnenscheiden und die Wirbelsäule unter direkter Ultraschallkontrolle.',
    intro: 'Der Ultraschall zeigt Nadel und Zielstruktur in Echtzeit. So lässt sich das Medikament gezielt dort einbringen, wo es wirken soll.',
    reasons: ['Gereizte Gelenke', 'Entzündete Schleimbeutel oder Sehnenscheiden', 'Ausgewählte Beschwerden an der Wirbelsäule'],
    approach: 'Nach Untersuchung und Aufklärung desinfizieren wir die Haut und führen die Nadel unter Ultraschallkontrolle gezielt an die betroffene Stelle. Verwendet werden je nach Befund örtliche Betäubungsmittel, Cortison oder Hyaluronsäure.',
    note: 'Belasten Sie die behandelte Stelle zunächst zurückhaltend. Nehmen Schmerz oder Schwellung deutlich zu oder treten Rötung oder Fieber auf, melden Sie sich bitte sofort ärztlich.',
  },
  {
    slug: 'stosswellentherapie',
    image: { name: 'stosswellentherapie', width: 1024, height: 1024, photo: true, caption: 'Symbolbild, KI-generiert', alt: 'Stoßwellentherapie an der Ferse.' },
    title: 'Stoßwellentherapie',
    teaser: 'Gezielte Therapie bei Beschwerden der Sehnen und ihrer Ansätze, häufig an Fuß, Schulter und Ellenbogen.',
    intro: 'Stoßwellen sind kurze Druckimpulse, die ohne Schnitt und ohne Nadel von außen auf das Gewebe wirken.',
    reasons: ['Kalkablagerungen an der Schulter', 'Hartnäckiger Fersenschmerz', 'Reizungen an Sehnenansätzen, etwa am Ellenbogen'],
    approach: 'Wir grenzen die schmerzende Struktur ein und führen den Behandlungskopf mit etwas Gel darüber. Die Stärke passen wir an Ihr Empfinden an, meist über mehrere Termine.',
    note: 'Das Verfahren eignet sich nicht für jede Beschwerde. Gegenanzeigen und andere Möglichkeiten klären wir vorher mit Ihnen.',
  },
  {
    slug: 'prp-acp',
    image: { name: 'prp-acp', height: 1150, alt: 'Ablauf der PRP-Behandlung in vier Schritten: Blutentnahme, Zentrifugation, Trennung der Blutbestandteile und Aufziehen des PRP in eine Spritze.' },
    title: 'PRP / ACP',
    teaser: 'Moderne Therapie mittels aufbereitetem Eigenblut.',
    intro: 'Für PRP beziehungsweise ACP werden Bestandteile Ihres eigenen Blutes konzentriert und an die betroffene Stelle gegeben.',
    reasons: ['Leichte bis mittlere Arthrose des Kniegelenks', 'Länger bestehende Sehnenreizungen wie der Tennisellenbogen'],
    approach: 'Wir nehmen wenig Blut ab, trennen es in der Zentrifuge und injizieren das Plasma, in der Regel unter Ultraschallkontrolle.',
    note: 'Die Wirkung ist nicht für alle Anwendungen gleich gut belegt und kann ausbleiben. Neuer Knorpel entsteht dadurch nach heutigem Kenntnisstand nicht nachweislich. Über Kosten und Alternativen sprechen wir vorab.',
  },
  {
    slug: 'akupunktur',
    image: { name: 'akupunktur', width: 940, height: 798, photo: true, alt: 'Akupunktur am Knie bei einem sitzenden Patienten.' },
    title: 'Akupunktur',
    teaser: 'Zusätzliche Schmerztherapie, insbesondere bei chronischen Schmerzen.',
    intro: 'Akupunktur kann eine Schmerzbehandlung begleiten. Vorher klären wir, woher die Beschwerden kommen.',
    reasons: ['Länger bestehende Rücken- oder Nackenschmerzen', 'Schmerzhafte Gelenke, etwa bei Kniearthrose'],
    approach: 'Feine sterile Einmalnadeln werden an ausgewählten Punkten gesetzt und bleiben eine Weile liegen. Über weitere Sitzungen entscheiden wir gemeinsam nach dem Verlauf.',
    note: 'Sagen Sie uns, wenn Sie blutverdünnende Medikamente nehmen. Kleine Blutergüsse sind möglich, und die Wirkung fällt unterschiedlich aus.',
  },
];
