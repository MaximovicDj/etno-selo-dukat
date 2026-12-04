// Owner-editable content. Only set hours.verified after confirming the schedule.
// Set an image's illustrative flag to false only after replacing it with a real photo.
export const venue = {
  name: "Етно село Дукат",
  nameLatin: "Etno selo Dukat",
  phone: "+381 64 005 0106",
  get tel() { return `tel:${this.phone.replace(/\s/g, '')}`; },
  // Confirmed contact email, displayed in the contact bar.
  email: "karatedubica@gmail.com",
  address: "Оскара Давича 24",
  localityName: "Мислођин",
  localityNameLatin: "Mislođin",
  municipality: "Обреновац",
  get region() { return `${this.municipality}, Београд`; },
  postalCode: "11500",
  country: "Србија",
  countryCode: "RS",
  get locality() { return `${this.localityName} ${this.postalCode}, ${this.country}`; },
  get location() { return `${this.localityName} · ${this.municipality} · ${this.country}`; },
  get directions() {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${this.name}, ${this.address}, ${this.locality}`)}`;
  },
  instagram: "https://www.instagram.com/etnoselodukat/",
  tiktok: "https://www.tiktok.com/@etno.selo.dukat",
  get socialProfiles() { return [this.instagram, this.tiktok]; },
  reviews: {
    label: "Погледајте рецензије на Гуглу",
    source:
      "https://www.google.com/travel/hotels/entity/CgoIzNHHrP30wqQqEAE?gsas=1",
  },
  hours: {
    // Confirmed by the owner from Google Business Profile.
    verified: true,
    schedule: [
      {
        label: "Уторак–недеља",
        dayOfWeek: [
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday",
        ],
        opens: "09:00",
        closes: "22:00",
      },
      {
        label: "Понедељак",
        dayOfWeek: ["https://schema.org/Monday"],
        opens: "00:00",
        closes: "00:00",
      },
    ],
    notice:
      "Радно време није потврђено. Молимо проверите телефоном пре доласка.",
  },
};
export const contactPage = {
  title: "Контакт и резервације",
  get description() {
    return `${venue.name} налази се на адреси ${venue.address}, у Мислођину код Обреновца, надомак Београда. Позовите нас за резервацију стола, смештаја или договор о прослави, а за долазак отворите упутства на Гугл мапама.`;
  },
  get callTitle() { return `Позовите ${venue.name}`; },
  callDescription: "За слободан термин и договор о посети најбоље је да нас позовете. Можете нам се јавити и имејлом.",
  addressTitle: "Адреса и долазак у Мислођин",
  arrival: "Налазимо се у Мислођину код Обреновца. Ако долазите из Београда или околине, отворите упутства на Гугл мапама пре поласка.",
  reservationsTitle: "Резервације ресторана, смештаја и прослава",
  reservationsDescription: "Приликом позива наведите жељени датум, број гостију и да ли планирате ручак, ноћење или прославу. Доступност, цене и услове договорите телефоном пре доласка.",
  restaurantLink: "јеловник ресторана",
  accommodationLink: "понуду смештаја",
  celebrationsLink: "меније за прославе",
};
export const navigation = [
  { id: "home", href: "/", label: "Почетна" },
  { id: "restaurant", href: "/restoran/", label: "Ресторан" },
  { id: "stay", href: "/smestaj/", label: "Смештај" },
  { id: "celebrations", href: "/proslave/", label: "Прославе" },
  { id: "contact", href: "/kontakt/", label: "Контакт" },
];
export const copy = {
  skip: "Пређи на садржај",
  call: "Позовите нас",
  directions: "Како до нас",
  contact: "Посетите нас",
  menu: "Мени",
  menuClose: "Затвори мени",
  hero: {
    eyebrow: "ДОБРО ДОШЛИ У ЕТНО СЕЛО ДУКАТ",
    title: ["Етно село Дукат", "у Мислођину"],
    description:
      "Ресторан домаће кухиње, смештај у традиционалним магазама и сала за прославе у Мислођину код Обреновца, близу Београда. Свратите на породични ручак, планирајте излет у природи или позовите за договор о боравку и прослави.",
    call: "Позовите за резервацију",
    scroll: "Откријте наш кутак",
  },
  highlights: {
    title: "Ресторан, смештај и прославе код Обреновца",
    description:
      "Погледајте јеловник, упознајте смештај и простор за прославе, па нам се јавите да договоримо ваш долазак.",
  },
  offer: {
    get short() { return `Сваке среде — свако домаће јело ${this.price} ${this.currency}`; },
    eyebrow: "СРЕДА ИМА СВОЈ УКУС",
    title: "Средом се окупљамо за столом.",
    lead: "Сваке среде — свако домаће јело",
    price: "400",
    currency: "динара",
    description:
      "Омиљени дан за домаћи ручак и добро друштво. Свратите и уживајте у укусима домаће кухиње.",
    link: "Позовите за више информација",
  },
  activities: {
    eyebrow: "ЗАЈЕДНО У ПРИРОДИ",
    title: "Породични предах у природи близу Београда",
    description:
      "Животиње на имању, дечје игралиште и зелено двориште део су нашег сеоског амбијента. За излет са породицом или пријатељима упознајте Дукат кроз фотографије и јавите нам се за договор о посети.",
    animalsTitle: "Упознајте животиње",
    playgroundTitle: "Дечје игралиште",
    items: [
      {
        number: "01",
        title: "Упознајте наше животиње",
        text: "Пони Срећко, муфлони, зечеви и голубови — мали сусрети који обрадују целу породицу.",
      },
      {
        number: "02",
        title: "Време за игру",
        text: "Дечје игралиште за мале авантуре, башта и тераса за породични предах.",
      },
      {
        number: "03",
        title: "Мир уз воду",
        text: "За љубитеље пецања, у близини постоји могућност за риболов.",
      },
    ],
  },
  gallery: {
    eyebrow: "ИНСПИРАЦИЈА ЗА ВАШ ПРЕДАХ",
    title: "Погледајте наше имање",
    description:
      "Наш кутак у Мислођину и детаљи сеоског одмора. Откријте мир, природу и аутентичну атмосферу нашег имања.",
  },
  homeContact: {
    title: "Како до Етно села Дукат",
    description:
      "За резервацију стола, смештаја или договор о прослави позовите нас. Адресу и упутства за долазак пронађите испод.",
  },
  practical: {
    eyebrow: "СВРАТИТЕ У МИСЛОЂИН",
    title: "Лепо је кад\nнам дођете.",
    description:
      "Домаћи ручак, породични излет или ноћ у магази — ваш предах почиње овде.",
    address: "Где смо",
    phone: "Чујемо се",
    hours: "Радно време",
    note: "Близу Обреновца и Београда",
    map: "Пут води до доброг друштва.",
    mapLabel: "Мислођин, Србија",
    mapLink: "Отворите Гугл мапе",
  },
  footer: {
    tagline: "Домаћински, од срца.",
    instagram: "Пратите нас на Инстаграму",
    tiktok: "Пратите нас на ТикТоку",
    credit: {
      label: "Израда сајта",
      name: "MIBIT Software",
      url: "https://mibitsoftware.com/",
    },
  },
  imageNotice: "Илустрација — није фотографија објекта",
};
export const restaurantPage = {
  title: "Етно ресторан домаће кухиње у Мислођину",
  description:
    "Ресторан Етно села Дукат налази се у Мислођину код Обреновца, близу Београда. Традиционална српска кухиња, башта и тераса део су нашег сеоског амбијента за породични ручак или дружење са пријатељима.",
  menuTitle: "Јеловник ресторана",
  gallery: {
    title: "Специјалитети домаће кухиње",
    description:
      "У нашем јеловнику су доручак и предјела, јела са роштиља, специјалитети испод сача и риба. Погледајте фотографије хране, а избор јела, порције и цене проверите у јеловнику.",
  },
  visit: {
    title: "Ручак у природи код Обреновца",
    description:
      "Ако из Обреновца или Београда планирате породични излет и ручак ван градске вреве, упознајте наш кутак у Мислођину. Оброк у ресторану можете повезати са временом проведеним у дворишту, уз башту и дечје игралиште на имању.",
    ambienceTitle: "Ручак у башти, на тераси или у сали",
    ambienceDescription:
      "За домаћу храну и разговор са породицом или пријатељима на располагању су башта, тераса и ресторанска сала. Позовите нас да проверите слободан сто и договорите долазак за ваш број гостију.",
    celebrationsIntro: "За окупљање поводом посебне прилике",
    celebrationsLink: "погледајте салу и понуду за прославе",
    stayIntro: "Ако желите да продужите предах,",
    stayLink: "погледајте смештај у традиционалним магазама",
    contactIntro: "За резервацију стола и упутства за долазак отворите",
    contactLink: "контакт и локацију",
  },
  offer: {
    title: "Домаћа јела средом",
    confirmationNotice:
      "Пре доласка позовите нас и потврдите актуелност понуде средом, цену и избор доступних јела.",
  },
  reservations: {
    title: "Резервације и долазак",
    description:
      "За резервацију стола позовите нас и наведите датум доласка и број гостију. Ресторан се налази у Мислођину; за долазак отворите упутства на Гугл мапама.",
  },
};

export const images = {
  poster: {
    src: "images/wednesday-poster-sharp-v2.webp",
    get alt() { return `Плакат Етно села Дукат: среда је дан за домаћу кухињу, домаћа кувана јела по ${copy.offer.price} ${copy.offer.currency}. За данашњи избор јела позовите ${venue.phone}.`; },
    illustrative: false,
    width: 1052,
    height: 1494,
    label: "Среда је дан за домаћу кухињу",
  },
  restaurantCard: {
    src: "images/restaurant-highlight-card.png",
    alt: "Домаћа пита на столу у башти Етно села ДУКАТ.",
    illustrative: false,
    width: 1086,
    height: 1448,
    label: "Домаћа трпеза",
  },
  stayCard: {
    src: "images/magaza-2.png",
    alt: "Плава традиционална кућица Магазе 2 у зеленом дворишту.",
    illustrative: false,
    width: 1024,
    height: 1536,
    label: "Плава Магаза 2",
  },
};

// Restored banner used on the home page.
export const bannerImage = {
  alt: "Етно село Дукат у Мислођину код Обреновца — поглед на имање.",
  illustrative: false,
  label: "Етно село Дукат",
  src: "images/dukat-banner-optimized.webp",
  width: 1536,
  height: 1536,
};

export const animalGallery = [
  {
    name: "Пони Срећко",
    description: "Мали сусрет за велике осмехе — пони Срећко је увек занимљив малим истраживачима.",
    icon: "horse",
    theme: "ochre",
    image: {
      src: "images/animal-pony-reference-crop.png",
      alt: "Пони Срећко поред дрвене ограде у сеоском амбијенту.",
      width: 355,
      height: 250,
      label: "Пони Срећко",
    },
  },
  {
    name: "Наш Дука",
    description: "Дука је наш кућни љубимац и део породице ДУКАТ. Један радознали поглед испод жутих колских точкова — и сеоски дан одмах постаје топлији.",
    icon: "dog",
    theme: "gold",
    image: {
      src: "images/animal-duka.png",
      alt: "Пас Дука у црвеном џемперићу одмара на трави између жутих точкова дрвених кола.",
      width: 1086,
      height: 1448,
      label: "Наш Дука",
    },
  },
  {
    name: "Козице",
    description: "Радознале козице су део нашег малог сеоског друштва.",
    icon: "goat",
    theme: "olive",
    image: {
      src: "images/animal-goats-real.jpg",
      alt: "Две козице у ограђеном делу Етно села ДУКАТ.",
      width: 959,
      height: 1440,
      label: "Козице",
    },
  },
  {
    name: "Мачке",
    description: "Нежни становници нашег села који лако освоје пажњу гостију.",
    icon: "cat",
    theme: "gold",
    image: {
      src: "images/animal-cats-real.jpg",
      alt: "Мачка са мачићима у дрвеној клупици са знаком Етно села ДУКАТ.",
      width: 1448,
      height: 1086,
      label: "Мачке",
    },
  },
  {
    name: "Голубови",
    description: "Застаните на тренутак и упознајте наше пернате комшије.",
    icon: "bird",
    theme: "terracotta",
    image: {
      src: "images/animal-pigeon-real-1.jpg",
      alt: "Бели голуб у голубарнику Етно села ДУКАТ.",
      width: 852,
      height: 1280,
      label: "Голубови",
    },
  },
  {
    name: "Голубови — још један сусрет",
    description: "Још један поглед на голубове који употпуњују сеоски амбијент.",
    icon: "bird",
    theme: "terracotta",
    image: {
      src: "images/animal-pigeon-real-2.jpg",
      alt: "Бело-црни голуб у голубарнику Етно села ДУКАТ.",
      width: 959,
      height: 1440,
      label: "Голубови",
    },
  },
];
export const playgroundImages = [
  {
    src: "images/playground-1.jpg",
    alt: "Деца на трамполини и дрвена љуљашка на игралишту Етно села ДУКАТ.",
    width: 852,
    height: 1280,
    label: "Игра, смех и природа",
  },
  {
    src: "images/playground-2.jpg",
    alt: "Дрвено дечје игралиште са љуљашком у дворишту Етно села ДУКАТ.",
    width: 852,
    height: 1280,
    label: "Кутак за мале авантуре",
  },
  {
    src: "images/playground-3.jpg",
    alt: "Тобоган и дрвене играчке у делу игралишта Етно села ДУКАТ.",
    width: 1279,
    height: 853,
    label: "Време за игру",
  },
  {
    src: "images/playground-chair-drawing.jpg",
    alt: "Дечји кутак са малим дрвеним столом, столицама и прибором за цртање у Етно селу ДУКАТ.",
    width: 1536,
    height: 2048,
    label: "Кутак за цртање",
  },
];

// Фотографије за галерију на почетној страници. Одвојене су од галерије
// смештаја како би се обе целине могле уређивати независно.
export const homeGalleryImages = [
  {
    src: "images/retouched/stay-gallery-courtyard-sign-natural-v1.png",
    alt: "Двориште Етно села ДУКАТ са дрвеним знаком и каменом стазом.",
    width: 1080,
    height: 1440,
    label: "Добро дошли у ДУКАТ",
  },
  {
    src: "images/magaza-1.png",
    alt: "Спољашњост Магазе 1 са црвеним дрвеним детаљима и цвећем.",
    width: 1024,
    height: 1536,
    label: "Шарена Магаза 1",
  },
  {
    src: "images/stay-gallery-yard-tools.png",
    alt: "Зелено двориште са старинским пољопривредним алатима и дрвеним бурадима.",
    width: 1080,
    height: 1440,
    label: "Детаљи сеоског дворишта",
  },
  {
    src: "images/magaza-2.png",
    alt: "Плава традиционална кућица Магазе 2 у зеленом дворишту.",
    width: 1024,
    height: 1536,
    label: "Плава Магаза 2",
  },
  {
    src: "images/dukat-fotografija-01.jpg",
    alt: "Традиционална кола у зеленом дворишту Етно села ДУКАТ.",
    width: 1536,
    height: 2048,
    label: "Традиционална кола",
  },
  {
    src: "images/dukat-fotografija-02.jpg",
    alt: "Башта са дрвеном надстрешницом и старинским колима у Етно селу ДУКАТ.",
    width: 1536,
    height: 2048,
    label: "Башта за дружење",
  },
  {
    src: "images/dukat-fotografija-05.jpg",
    alt: "Етно кутак са дрвеним знаком и традиционалним детаљима у Етно селу ДУКАТ.",
    width: 1536,
    height: 2048,
    label: "Етно кутак ДУКАТА",
  },
  {
    src: "images/dukat-fotografija-07.jpg",
    alt: "Зелено двориште Етно села ДУКАТ са старинским колима и баштом.",
    width: 1536,
    height: 2048,
    label: "Двориште у зеленилу",
  },
  {
    src: "images/dukat-fotografija-08.jpg",
    alt: "Старински плави алат и традиционалне магазе у дворишту Етно села ДУКАТ.",
    width: 1536,
    height: 2048,
    label: "Старински алати и магазе",
  },
];

export const galleryImages = [
  {
    src: "images/stay-gallery-garden-retreat.png",
    alt: "Поглед на зелено двориште Етно села ДУКАТ са стазама и дрвеним објектима.",
    width: 1080,
    height: 1440,
    label: "Двориште Етно села ДУКАТ",
  },
  {
    src: "images/magaza-1-interior-1.png",
    alt: "Унутрашњост Магазе 1 са народним детаљима, гитаром и цветним прекривачем.",
    width: 1080,
    height: 1440,
    label: "Магаза 1 — унутрашњост",
  },
  {
    src: "images/retouched/stay-gallery-courtyard-sign-natural-v1.png",
    alt: "Двориште Етно села ДУКАТ са дрвеним знаком и каменом стазом.",
    width: 1080,
    height: 1440,
    label: "Добро дошли у ДУКАТ",
  },
  {
    src: "images/magaza-1.png",
    alt: "Спољашњост Магазе 1 са црвеним дрвеним детаљима и цвећем.",
    width: 1024,
    height: 1536,
    label: "Магаза 1 — споља",
  },
  {
    src: "images/magaza-1-interior-2.png",
    alt: "Кревет у Магази 1 са цветним прекривачем и традиционалним ћилимом.",
    width: 1440,
    height: 1080,
    label: "Магаза 1 — соба",
  },
  {
    src: "images/stay-gallery-yard-tools.png",
    alt: "Зелено двориште са старинским пољопривредним алатима и дрвеним бурадима.",
    width: 1080,
    height: 1440,
    label: "Детаљи сеоског дворишта",
  },
  {
    src: "images/magaza-2.png",
    alt: "Плава традиционална кућица Магазе 2 у зеленом дворишту.",
    width: 1024,
    height: 1536,
    label: "Магаза 2 — споља",
  },
  {
    src: "images/magaza-2-interior-1.jpg",
    alt: "Кревет и народни ћилим у унутрашњости Магазе 2.",
    width: 1080,
    height: 1440,
    label: "Магаза 2 — соба",
  },
  {
    src: "images/magaza-3.png",
    alt: "Спољашњост Магазе 3 са дрвеним степеништем и зеленим детаљима.",
    width: 1024,
    height: 1536,
    label: "Магаза 3 — у припреми",
  },
  {
    src: "images/magaza-1-interior-3.png",
    alt: "Кревет у Магази 1 са цветним прекривачем и каменим зидом.",
    width: 1080,
    height: 1440,
    label: "Магаза 1 — детаљи собе",
  },
  {
    src: "images/magaza-2-interior-2.jpg",
    alt: "Унутрашњи детаљ Магазе 2 са старинским огледалом и ћилимом.",
    width: 1080,
    height: 1440,
    label: "Магаза 2 — детаљи",
  },
  {
    src: "images/magaza-2-interior-3.jpg",
    alt: "Кревет, прозор и традиционални детаљи у Магази 2.",
    width: 1080,
    height: 1440,
    label: "Магаза 2 — унутрашњост",
  },
  {
    src: "images/magaza-2-interior-4.jpg",
    alt: "Дрвене греде и кревет у Магази 2.",
    width: 1080,
    height: 1440,
    label: "Магаза 2 — соба за одмор",
  },
];
// Owner-supplied photograph used only in the accommodation hero.
export const accommodationHeroImage = {
  src: "images/stay-hero-blue-cottage.png",
  alt: "Плава традиционална кућица са дрвеним колима у дворишту Етно села Дукат.",
  width: 1024,
  height: 1536,
  label: "Традиционални кутак за предах",
};

// Owner-supplied horizontal photograph used in the accommodation inquiry block.
// It is intentionally separate from the gallery so this call-to-action always keeps a calm, wide composition.
export const accommodationInquiryImage = {
  src: "images/magaza-1-interior-2.png",
  alt: "Традиционално уређена соба Магазе 1 са дрвеним креветом, ћилимом и цветним прекривачем.",
  width: 1448,
  height: 1086,
  label: "Предах у Магази 1",
};
export const accommodationPage = {
  eyebrow: "СМЕШТАЈ · ЕТНО СЕЛО ДУКАТ",
  title: "Смештај у Мислођину код Обреновца",
  description:
    "Смештај Етно села Дукат налази се у Мислођину код Обреновца, надомак Београда. Упознајте традиционалне магазе и позовите нас да проверите слободан термин за ноћење или викенд одмор у природи.",
  unitsHeading: "Ноћење у традиционалним магазама",
  unitsDescription:
    "Погледајте Магазу 1 и Магазу 2 и распитајте се о слободним терминима. Магаза 3 је у припреми и још није доступна за резервацију.",
  preparationLabel: "у припреми",
  pricing: {
    amountEUR: 40,
    get label() { return `Преноћиште ${this.amountEUR} €`; },
    caption: "информације телефоном",
  },
  facts: [
    { icon: "home", title: "Фотографије", text: "екстеријер и ентеријер" },
    { icon: "tree", title: "Сеоски амбијент", text: "у Мислођину" },
    { icon: "calendar", title: "Резервације", text: "телефоном" },
  ],
  nature: {
    title: "Одмор у природи надомак Београда",
    description:
      "Боравак у магази можете повезати са ручком у ресторану и временом проведеним у дворишту Етно села Дукат. Башта, дечје игралиште и животиње на имању део су сеоског амбијента за породични предах.",
  },
  gallery: {
    title: "Фотографије смештаја",
    description:
      "Погледајте двориште, спољашњост магаза и фотографије ентеријера. На картицама Магазе 1 и Магазе 2 отворите галерију изабране јединице; за Магазу 3 у припреми приказана је спољашњост.",
  },
  beforeBooking: {
    title: "Информације пре резервације",
    availability:
      "Слободан термин за Магазу 1 или Магазу 2 проверите телефоном пре планирања доласка.",
    equipment:
      "Број гостију, распоред лежајева и опрему изабране магазе проверите пре него што потврдите боравак.",
    arrival:
      "Пре поласка проверите време пријаве и одјаве и упутства за долазак.",
    contactLink: "Контакт и упутства за долазак",
  },
  reservation: {
    eyebrow: "ДОГОВОРИМО ВАШ ДОЛАЗАК",
    title: "Резервација смештаја",
    description:
      "За резервацију преноћишта позовите нас и наведите жељене датуме, број гостију и магазу која вас занима. Телефоном проверите слободан термин, цену и услове боравка пре потврде резервације.",
  },
  restaurant: {
    title: "Ресторан током вашег боравка",
    description:
      "У Етно селу Дукат налази се и ресторан домаће кухиње. Погледајте јеловник са ценама и позовите нас за договор о оброку током боравка.",
    link: "Погледајте ресторан и јеловник",
  },
  imageNote:
    "",
  inquiry: "Проверите слободан термин",
  back: "Назад на почетну",
  units: [
    {
      name: "Магаза 1",
      number: "01",
      description:
        "Магаза са црвеним дрвеним детаљима и традиционално уређеним ентеријером. Погледајте фотографије простора, а слободан термин и услове ноћења проверите телефоном.",
      image: {
        src: "images/magaza-1.png",
        alt: "Спољашњост Магазе 1 са црвеним дрвеним детаљима и цвећем.",
        label: "Магаза 1",
        width: 1024,
        height: 1536,
      },
      gallery: [
        {
          src: "images/magaza-1.png",
          alt: "Спољашњост Магазе 1 са црвеним дрвеним детаљима и цвећем.",
          label: "Магаза 1",
          width: 1024,
          height: 1536,
        },
        {
          src: "images/magaza-1-interior-1.png",
          alt: "Ентеријер Магазе 1 са дрвеним гредама, гитаром и традиционалним текстилом.",
          label: "Магаза 1 — ентеријер",
          width: 1086,
          height: 1536,
        },
        {
          src: "images/magaza-1-interior-2.png",
          alt: "Лежај у Магази 1 са цветним прекривачем и традиционалним детаљима.",
          label: "Магаза 1 — ентеријер",
          width: 1536,
          height: 1152,
        },
        {
          src: "images/magaza-1-interior-3.png",
          alt: "Ентеријер Магазе 1 са каменим зидом, лежајем и цветним прекривачем.",
          label: "Магаза 1 — ентеријер",
          width: 1086,
          height: 1536,
        },
      ],
    },
    {
      name: "Магаза 2",
      number: "02",
      description:
        "Плава традиционална кућица у зеленом дворишту, са дрвеним гредама и лежајем у ентеријеру. У галерији погледајте спољашњост и унутрашњост, а за термин и услове боравка позовите нас.",
      image: {
        src: "images/magaza-2.png",
        alt: "Спољашњост Магазе 2, плаве традиционалне кућице у зеленом дворишту.",
        label: "Магаза 2",
        width: 1024,
        height: 1536,
      },
      gallery: [
        {
          src: "images/magaza-2.png",
          alt: "Спољашњост Магазе 2, плаве традиционалне кућице у зеленом дворишту.",
          label: "Магаза 2 — споља",
          width: 1024,
          height: 1536,
        },
        {
          src: "images/magaza-2-interior-1.jpg",
          alt: "Ентеријер Магазе 2 са дрвеним гредама и лежајем.",
          label: "Магаза 2 — ентеријер",
          width: 1536,
          height: 2048,
        },
        {
          src: "images/magaza-2-interior-2.jpg",
          alt: "Ентеријер Магазе 2 са лежајем и традиционалним текстилом.",
          label: "Магаза 2 — ентеријер",
          width: 1536,
          height: 2048,
        },
        {
          src: "images/magaza-2-interior-3.jpg",
          alt: "Ентеријер Магазе 2 са традиционалним ћилимом и лежајем.",
          label: "Магаза 2 — ентеријер",
          width: 1536,
          height: 2048,
        },
        {
          src: "images/magaza-2-interior-4.jpg",
          alt: "Ентеријер Магазе 2 са огледалом, столицом и традиционалним ћилимом.",
          label: "Магаза 2 — ентеријер",
          width: 1536,
          height: 2048,
        },
      ],
    },
    {
      name: "Магаза 3",
      number: "03",
      description:
        "Ова магаза се припрема и још није доступна за резервацију. До завршетка припреме можете погледати фотографију спољашњости.",
      inPreparation: true,
      image: {
        src: "images/magaza-3.png",
        alt: "Спољашњост Магазе 3 са зеленим дрвеним детаљима и степеништем.",
        label: "Магаза 3",
        width: 1024,
        height: 1536,
      },
      gallery: [
        {
          src: "images/magaza-3.png",
          alt: "Спољашњост Магазе 3 са зеленим дрвеним детаљима и степеништем.",
          label: "Магаза 3 — у припреми",
          width: 1024,
          height: 1536,
        },
      ],
    },
  ],
};

export const magazaImages = accommodationPage.units.flatMap((unit) => unit.gallery);

// Menu text transcribed from the owner's supplied cenovnikzastolice.png.
// Unconfirmed historical package prices are not included in this content model.
export const celebration = {
  pageTitle: "Простор за прославе у Мислођину код Обреновца",
  pageDescription:
    "Организујте породичну прославу у Етно селу Дукат у Мислођину код Обреновца, близу Београда. Ресторанска сала у етно амбијенту, домаћа кухиња и избор менија основа су договора за ваше окупљање.",
  galleryTitle: "Сала ресторана",
  galleryDescription: "Пријатан амбијент за прославе и породична окупљања",
  eyebrow: "ЗА ВАШЕ НАЈЛЕПШЕ ТРЕНУТКЕ",
  capacity: 70,
  get title() { return `Сала за прославе до ${this.capacity} гостију`; },
  get description() { return `Окупите драге људе у нашој сали за прославе и догађаје. Топлина дрвета, традиционални детаљи и домаћа трпеза дају посебан печат вашем заједничком дану. Сала прима до ${this.capacity} гостију.`; },
  get organization() { return `За организацију прославе позовите нас: проверићемо слободан термин, број гостију — до ${this.capacity} људи — и изабрани пакет, па договорити детаље вашег доласка. Мени можемо прилагодити вашим жељама.`; },
  cta: "Договорите своју прославу",
  image: {
    src: "images/celebration-hall-wide.jpg",
    width: 1086,
    height: 1448,
    illustrative: false,
    label: "Наша сала за прославе",
    alt: "Сала за прославе Етно села ДУКАТ са свечано постављеним столовима и традиционалним украсима.",
  },
  pricingTitle: "Менији и пиће за прославе",
  pricingLead: "Изаберите мени за своју прославу.",
  pricingNotice:
    "Актуелну цену изабраног пакета и коначну понуду хране и пића потврдите телефоном приликом договора о прослави.",
  menuIncluded: "Храна + домаће пиће укључено у цену",
  typesTitle: "Које врсте прослава организујемо",
  typesDescription:
    "Наша сала је простор за породичне прославе и окупљања уз домаћу трпезу. Реците нам којим поводом окупљате госте, колико људи очекујете и који термин желите, како бисмо проверили да ли простор и понуда одговарају вашем догађају.",
  agreementTitle: "Договор о термину и менију",
  agreementText: "Отворени смо за сваки договор и прилагођавање менија вашим жељама. Заједно можемо договорити избор хране и пића, као и састав менија према вашим потребама и врсти прославе.",
  restaurantIntro: "За понуду ван прослава",
  restaurantLink: "погледајте ресторан и јеловник",
  contactIntro: "За адресу и упутства за долазак отворите",
  contactLink: "контакт и локацију",
  stay: {
    title: "Смештај за госте прославе",
    description:
      "Ако неко од гостију жели да преноћи после прославе, погледајте смештај у традиционалним магазама Етно села Дукат. Слободан термин, број гостију које је могуће сместити и услове ноћења проверите засебно пре договора о боравку.",
    link: "Погледајте смештај и информације о резервацији",
  },
  agreementClosing: "Ваше је да славите — за храну, пиће и добру атмосферу препустите се нама!",
  booking: "Договорите термин",
  drinksTitle: "Домаћа пића",
  drinksLead: "У понуди домаћих и осталих пића:",
  drinkGroups: [
    { title: "Кафа", items: ["Домаћа кафа", "Еспресо", "Нес кафа"] },
    { title: "Жестока пића", items: ["Домаћа ракија — шљивовица и дуња", "Горки лист", "Вињак", "Вотка", "Џин", "Вермут"] },
    { title: "Пиво", items: ["Зајечарско", "Туборг"] },
    { title: "Вино", items: ["Винарија Алексић — бело, црвено и розе вино"] },
    { title: "Безалкохолна пића", items: ["Књаз Милош", "Аква Вива", "Пепси", "Миринда", "Кокта", "Сок од јабуке"] },
  ],
  packages: [
    {
      name: "Мени 1",
      color: "#d9ae6c",
      items: [
        { title: "Башта салата", description: "Парадајз, краставац, купус, зелена салата и љута паприка." },
        { title: "Бели мрс", description: "Стари сир, качкаваљ, кајмак и урнебес." },
        { title: "Мешани роштиљ", description: "Ћевапи, кобасица, свињски врат, пилећи филе, димљена крилца, похована пилетина и пилећи батак, све сервирано са помфритом." },
        { title: "Хлеб", description: "" },
      ],
    },
    {
      name: "Мени 2",
      color: "#e99a23",
      items: [
        { title: "Предјело", description: "Домаћа пршута, димљени врат, две врсте слане торте, кулен, будимска, руска салата, уштипци од теста и гибаница." },
        { title: "Башта салата", description: "Парадајз, краставац, купус, зелена салата и љута паприка." },
        { title: "Бели мрс", description: "Стари сир, качкаваљ, кајмак и урнебес." },
        { title: "Мешани роштиљ", description: "Ћевапи, кобасица, свињски врат, пилећи филе, димљена крилца, похована пилетина и пилећи батак, све сервирано са помфритом." },
        { title: "Хлеб", description: "" },
      ],
    },
    {
      name: "Мени 3",
      color: "#ff8b25",
      items: [
        { title: "Предјело", description: "Домаћа пршута, димљени врат, две врсте слане торте, кулен, будимска, руска салата, уштипци од теста и гибаница." },
        { title: "Мешана чорба", description: "" },
        { title: "Башта салата", description: "Парадајз, краставац, купус, зелена салата и љута паприка." },
        { title: "Бели мрс", description: "Стари сир, качкаваљ, кајмак и урнебес." },
        { title: "Мешани роштиљ", description: "Ћевапи, кобасица, свињски врат, пилећи филе, димљена крилца, похована пилетина и пилећи батак, све сервирано са помфритом." },
        { title: "Хлеб", description: "" },
      ],
    },
  ],
};

export const celebrationGalleryImages = [
  {
    src: "images/retouched/celebration-gallery-1-contrast-v3.png",
    width: 1086,
    height: 1448,
    label: "Сала ресторана",
    alt: "Постављени столови и дрвене греде у сали за прославе Етно села ДУКАТ.",
  },
  {
    src: "images/celebrations/celebration-interior-01-natural.png",
    width: 1536,
    height: 2048,
    label: "Трпеза уз етно збирку",
    alt: "Постављена трпеза са дрвеним столицама испред витрине са старинским предметима и српске заставе.",
  },
  {
    src: "images/celebrations/celebration-interior-02-natural.png",
    width: 2048,
    height: 1536,
    label: "Поглед на ресторанску салу",
    alt: "Округли и правоугаони постављени столови у сали са дрвеним гредама и старинским украсима.",
  },
  {
    src: "images/celebrations/celebration-interior-03-natural.png",
    width: 2048,
    height: 1536,
    label: "Сала спремна за госте",
    alt: "Поглед преко свечано постављене трпезе на салу са традиционалним тканинама и музичким кутком.",
  },
  {
    src: "images/celebrations/celebration-interior-04-natural.png",
    width: 2048,
    height: 1536,
    label: "Округла трпеза у етно амбијенту",
    alt: "Округли сто постављен за госте испред прозора, традиционалних ћилима и натписа Етно село Дукат.",
  },
  {
    src: "images/celebrations/celebration-owner-01-natural.png",
    width: 1448,
    height: 1086,
    label: "Трпеза поред прозора",
    alt: "Столови са белим столњацима, дрвене столице и традиционални предмети на зиду поред прозора сале.",
  },
  {
    src: "images/celebrations/celebration-owner-03-natural.png",
    width: 1448,
    height: 1086,
    label: "Етно детаљи и домаћа атмосфера",
    alt: "Трпезе са дрвеним столицама испод прозора и шарених традиционалних тканина на зидовима сале.",
  },
  {
    src: "images/celebrations/celebration-owner-04-natural.png",
    width: 1448,
    height: 1086,
    label: "Кутак за породична окупљања",
    alt: "Сто са белим столњаком и бордо надстолњаком, окружен дрвеним столицама и етно украсима.",
  },
];
