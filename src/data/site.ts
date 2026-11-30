// Innhold hentet fra www.nrbas.no (norsk versjon). Språket er beholdt.

export const company = {
  name: 'Norges Rørleggerbedrift AS',
  short: 'NRB',
  orgnr: '993 770 000',
  phone: '22 65 95 00',
  phoneHref: 'tel:+4722659500',
  email: 'post@nrbas.no',
  address: ['Gneisveien 4B', '1914 Ytre Enebakk'],
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Gneisveien+4B,+1914+Ytre+Enebakk',
  intranet: 'https://norgesrorleggerbedrift.sharepoint.com/',
};

// Samme menyvalg som originalen: Hjem · Intranett · Åpenhetsloven
export const nav = [
  { label: 'Hjem', href: '/' },
  { label: 'Intranett', href: '/intranett/' },
  { label: 'Åpenhetsloven', href: '/apenhetsloven/' },
];

export const languages = [
  { code: 'NO', label: 'norsk', active: true },
  { code: 'EN', label: 'English', active: false },
  { code: 'PL', label: 'polski', active: false },
];

export const regions = ['Oslo', 'Akershus', 'Buskerud', 'Østfold'];

export type Service = {
  title: string;
  text: string;
  tags: string[];
  icon: 'sanitar' | 'varme' | 'sprinkler' | 'vann' | 'total' | 'spreng' | 'grav' | 'bronn';
  photo?: string;
  alt?: string;
};

// «Pro og UTF» = prosjektering og utførelse
export const ownServices: Service[] = [
  {
    title: 'Sanitærinstallasjoner',
    text: 'Komplette sanitæranlegg – fra prosjektering til ferdig montert installasjon.',
    tags: ['PRO', 'UTF'],
    icon: 'sanitar',
    photo: 'sanitar',
    alt: 'Røropplegg for bad i nytt boligbygg med rør-i-rør og fordelerskap',
  },
  {
    title: 'Varme- og kuldeinstallasjoner',
    text: 'Vannbårne varme- og kjøleanlegg for store kommunale og private bygg.',
    tags: ['PRO', 'UTF'],
    icon: 'varme',
    photo: 'varme',
    alt: 'Teknisk rom med isolerte varme- og kjølerør, pumper og varmepumpe',
  },
  {
    title: 'Slukkeinstallasjoner',
    text: 'Sprinkler- og slukkeanlegg som sikrer bygg og mennesker mot brann.',
    tags: ['PRO', 'UTF'],
    icon: 'sprinkler',
    photo: 'sprinkler',
    alt: 'Røde sprinklerrør og sprinklerhoder i taket i en parkeringskjeller',
  },
  {
    title: 'Vannforsynings- og avløpsanlegg',
    text: 'Anlegg for vannforsyning og avløp, planlagt og utført etter gjeldende krav.',
    tags: ['PRO', 'UTF'],
    icon: 'vann',
    photo: 'vann',
    alt: 'Vanninntak med ventiler og avløpsrør i kjelleren i et stort bygg',
  },
];

export const partnerServices: Service[] = [
  {
    title: 'Totaltekniske entrepriser',
    text: 'Vi leverer alt teknisk i samarbeid med samarbeidspartnere, inkludert elektro- og ventilasjonsarbeider.',
    tags: ['Totalentreprise'],
    icon: 'total',
  },
  {
    title: 'Sprengningsarbeider',
    text: 'Utførelse i samarbeid med våre partnere.',
    tags: ['UTF', 'I samarbeid'],
    icon: 'spreng',
  },
  {
    title: 'Gravearbeider',
    text: 'Utførelse i samarbeid med våre partnere.',
    tags: ['UTF', 'I samarbeid'],
    icon: 'grav',
  },
  {
    title: 'Energibrønner',
    text: 'Utførelse i samarbeid med våre partnere.',
    tags: ['UTF', 'I samarbeid'],
    icon: 'bronn',
  },
];

export const certifications = [
  { name: 'Sentralt godkjent', img: '/images/badges/sentralt-godkjent.png', href: 'https://sgregister.dibk.no/enterprises/993770000', w: 320, h: 326 },
  { name: 'Godkjent leverandør i StartBANK', img: '/images/badges/startbank.png', href: null, w: 502, h: 312 },
  { name: 'Fagrådet for våtrom', img: '/images/badges/fagradet-vatrom.png', href: 'https://ffv.no/godkjente-vatromsbedrifter/', w: 230, h: 204 },
  { name: 'FG-kontroll', img: '/images/badges/fg-kontroll.png', href: 'https://fgkontroll.no/sertifiserte-foretak/7d524186-4dfd-4c6f-bdbc-68575e9452df', w: 228, h: 118 },
];
