// Texte der Leistungsseiten. Entwurf – ärztlich und rechtlich zu prüfen.
export interface Service {
  slug: string;
  title: string;
  teaser: string;
  intro: string;
  sections: { title: string; text?: string; items?: string[] }[];
}

export const services: Service[] = [
  {
    slug: 'muskuloskeletale-probleme',
    title: 'Muskuloskeletale Probleme',
    teaser: 'Wir kümmern uns um Beschwerden an Rücken, Gelenken, Muskeln und Sehnen.',
    intro: 'Wir untersuchen Schmerzen und Bewegungseinschränkungen, etwa an Rücken, Schulter, Hüfte oder Knie, auch nach bereits versorgten Verletzungen.',
    sections: [
      { title: 'Diagnostik', text: 'Am Anfang stehen Gespräch und körperliche Untersuchung. Vorhandene Arztbriefe und Aufnahmen sehen wir mit an. Mit dem Ultraschall lassen sich Sehnen, Muskeln und oberflächliche Gelenkanteile auch in der Bewegung beurteilen.' },
      { title: 'Behandlung', items: ['Angepasste Belastung, Übungen und Physiotherapie', 'Bei Bedarf Schmerzmedikamente', 'Ultraschallgesteuerte Injektionen oder Stoßwellentherapie in ausgewählten Fällen'] },
    ],
  },
  {
    slug: 'osteoporose',
    title: 'Osteoporose',
    teaser: 'Abklärung Ihres Frakturrisikos, individualisierte Therapie und Vorsorge.',
    intro: 'Bei Osteoporose nimmt die Stabilität der Knochen ab. Alter, frühere Brüche, bestimmte Erkrankungen und Medikamente wie eine längere Cortisonbehandlung erhöhen das Risiko.',
    sections: [
      { title: 'Diagnostik', text: 'Gespräch, Untersuchung, vorhandene Befunde und bei Bedarf Laborwerte und eine Knochendichtemessung (DXA). Der Messwert allein sagt das Bruchrisiko nicht voraus, deshalb beziehen wir weitere Risikofaktoren ein.' },
      { title: 'Behandlung', items: ['Kraft- und Gleichgewichtstraining, Sturzvorbeugung', 'Ausreichende Versorgung mit Calcium und Vitamin D', 'Medikamente bei erhöhtem Frakturrisiko, nach Besprechung von Nutzen und Nebenwirkungen', 'Verlaufskontrollen'] },
    ],
  },
  {
    slug: 'ultraschallgesteuerte-injektionen',
    title: 'Ultraschallgesteuerte Injektionen',
    teaser: 'Injektionen an Gelenke, Schleimbeutel, Sehnenscheiden und die Wirbelsäule unter direkter Ultraschallkontrolle.',
    intro: 'Im Ultraschall sind Zielstruktur und Nadel während der Injektion sichtbar. Ob eine Injektion zur Ursache Ihrer Beschwerden passt, klären wir vorher durch eine Untersuchung.',
    sections: [
      { title: 'Einsatzgebiete', items: ['Gelenke, zum Beispiel Knie und Schulter', 'Schleimbeutel, Sehnen und Sehnenscheiden', 'Ausgewählte Strukturen an der Wirbelsäule'] },
      { title: 'Wirkstoffe', text: 'Je nach Befund ein örtliches Betäubungsmittel, Cortison oder Hyaluronsäure.' },
      { title: 'Nach der Injektion', text: 'Schonen Sie die Stelle vor starker Belastung. Bei deutlich zunehmenden Schmerzen oder Schwellung, starker Rötung oder Fieber melden Sie sich bitte umgehend ärztlich. Über Risiken klären wir Sie vor der Behandlung auf.' },
    ],
  },
  {
    slug: 'stosswellentherapie',
    title: 'Stoßwellentherapie',
    teaser: 'Gezielte Therapie bei Beschwerden der Sehnen und ihrer Ansätze, häufig an Fuß, Schulter und Ellenbogen.',
    intro: 'Stoßwellen werden von außen über die Haut abgegeben. In Betracht kommen sie zum Beispiel bei Kalkschulter oder anhaltendem Fersenschmerz.',
    sections: [
      { title: 'Ablauf', text: 'Nach der Untersuchung wird der Behandlungskopf mit Kontaktgel über die betroffene Stelle geführt. Die Intensität richtet sich nach Befund und Verträglichkeit. Meist sind mehrere Sitzungen geplant.' },
      { title: 'Eignung', text: 'Nicht für jede Beschwerde geeignet. Gegenanzeigen und Alternativen besprechen wir vorab.' },
    ],
  },
  {
    slug: 'prp-acp',
    title: 'PRP / ACP',
    teaser: 'Moderne Therapie mittels aufbereitetem Eigenblut.',
    intro: 'Aus einer kleinen Blutprobe wird durch Zentrifugieren plättchenreiches Plasma gewonnen und an die betroffene Stelle injiziert, bei Bedarf unter Ultraschallkontrolle.',
    sections: [
      { title: 'Mögliche Anwendungen', items: ['Leichte bis mittlere Kniearthrose mit anhaltenden Beschwerden', 'Chronische Sehnenprobleme, etwa der Tennisellenbogen'] },
      { title: 'Studienlage', text: 'Die Belege sind nicht für alle Anwendungen gleich gut. Eine Besserung ist möglich, aber nicht sicher. Ein Nachwachsen von Knorpel ist nicht belegt. Kosten und Alternativen besprechen wir vorher.' },
    ],
  },
  {
    slug: 'akupunktur',
    title: 'Akupunktur',
    teaser: 'Zusätzliche Schmerztherapie, insbesondere bei chronischen Schmerzen.',
    intro: 'Akupunktur bieten wir ergänzend an, etwa bei länger bestehenden Rücken- oder Nackenschmerzen und bei Kniearthrose. Sie ersetzt nicht die Abklärung der Ursache.',
    sections: [
      { title: 'Ablauf', text: 'Nach Gespräch und Untersuchung werden feine, sterile Einmalnadeln gesetzt, die für eine bestimmte Zeit verbleiben.' },
      { title: 'Zu beachten', text: 'Bitte nennen Sie uns blutverdünnende Medikamente und Vorerkrankungen. An den Einstichstellen können kleine Blutungen oder Blutergüsse entstehen. Die Wirkung ist von Person zu Person verschieden.' },
    ],
  },
  {
    slug: 'arthrose',
    title: 'Arthrose',
    teaser: 'Konservative Therapiemaßnahmen bei Gelenkbeschwerden.',
    intro: 'Arthrose ist eine Erkrankung des Gelenks, bei der vor allem der Knorpel abgebaut wird. Typisch sind Anlaufschmerz, Belastungsschmerz und eingeschränkte Beweglichkeit.',
    sections: [
      { title: 'Diagnostik', text: 'Gespräch und Untersuchung, bei Bedarf Ultraschall, Röntgen oder MRT.' },
      { title: 'Behandlung', items: ['Bewegungs- und Physiotherapie', 'Medikamente gegen Schmerz und Entzündung, abgestimmt auf Ihre Risiken', 'Ultraschallgesteuerte Injektionen in ausgewählten Fällen', 'Ergänzend Hyaluronsäure oder PRP; die Studienlage ist je nach Gelenk und Stadium unterschiedlich'] },
      { title: 'Wann eine Operation?', text: 'Wenn Schmerzen und Einschränkungen trotz konservativer Behandlung fortbestehen.' },
    ],
  },
];
