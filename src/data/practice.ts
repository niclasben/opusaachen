// Stammdaten der Praxis – hier ändern, gilt für die ganze Website.
export const practice = {
  name: 'Privatpraxis Dr. Elke und Dr. Michael Benning',
  subtitle: 'für Anästhesie und Orthopädie',
  street: 'Ronheider Berg 249',
  zip: '52076',
  city: 'Aachen',
  phone: '+49 173 5290924',
  email: 'info@opus-aachen.de',
  /** Buchungslink aus Tomedo. Solange leer, erscheint nur Telefon und E-Mail. */
  bookingUrl: '',
  /** z. B. [['Montag', '08:00–14:00']]. Solange leer, erscheint ein Platzhalter. */
  hours: [] as [string, string][],
};
export const tel = `tel:${practice.phone.replace(/\s/g, '')}`;
export const gmbh = {
  name: 'OPUS Benning GmbH',
  cts: 'https://opus-benning.de/ultraschallgesteuerte-karpalbandspaltung/',
  trigger: 'https://opus-benning.de/ultraschallgesteuerte-ringbandspaltung/',
};
