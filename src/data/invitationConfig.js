// ============================================================
//  SAARE BADLAV SIRF IS FILE MEIN KARNE HAIN
// ============================================================

// Photos: src/assets/web/ mein. Naya photo daalna ho to wahi naam rakhein, ya yahan naam badlein.
import murti from '../assets/web/maa.webp';          // CHANGE MAA TAPTI IMAGE HERE (transparent)
import ghat from '../assets/web/ghat.webp';          // CHANGE PAGE-4 BANNER HERE
import yatra1 from '../assets/yatra-nagar.webp';     // CHANGE YATRA PHOTOS HERE
import yatra2 from '../assets/yatra-dhwaj.webp';
import yatra3 from '../assets/yatra-marg.webp';
import yatra4 from '../assets/web/g-rath.webp';
import darshan1 from '../assets/web/g-mandir.webp';
import darshan2 from '../assets/web/g-shringar.webp';
import darshan3 from '../assets/web/g-deep.webp';
import river from '../assets/river.webp';
import surat from '../assets/web/surat.webp';        // CHANGE SURAT SANGAM IMAGE HERE
import poster from '../assets/poster.webp';          // CHANGE POSTER HERE
import song from '../assets/song.mp3';               // CHANGE BHAJAN / AUDIO HERE

export const assets = { murti, ghat, surat, gallery: [yatra2, yatra1, yatra3, yatra4, river, darshan1, darshan2, darshan3], poster, song };

// YAHAN APNI WEBSITE KA LINK DALEIN
export const siteUrl = 'https://maa-tapti-padyatra-nimantran-2027.vercel.app';

export const share = {
  label: 'अन्य श्रद्धालुओं को निमंत्रण भेजें',
  title: 'माँ ताप्ती सम्पूर्ण परिक्रमा पदयात्रा 2027',
  sheetTitle: 'निमंत्रण साझा करें',
  hint: 'Instagram/Snapchat के लिए फ़ोन का शेयर मेन्यू खुलेगा।',
  message:
    '॥ जय माँ ताप्ती ॥\n\nसूर्यपुत्री माँ ताप्ती के पावन आशीर्वाद से आप सपरिवार सादर आमंत्रित हैं।\n\n*माँ ताप्ती सम्पूर्ण परिक्रमा पदयात्रा 2027*\n02 जनवरी से 04 मार्च 2027 — मुलताई से सूरत तक\n\nनिमंत्रण देखें:',
};

export const timers = {
  autoOpenMs: 6500,    // itni der tak button na dabaya to darwaze khud khulenge
  autoScrollMs: 5000,  // darwaze khulne ke baad itni der rukne par neeche scroll
};

export const text = {
  ads: {
    tickerHeading: 'व्यापारिक विज्ञापन एवं प्रचार',
    heading: 'हमारे विज्ञापन सहयोगी',
    sub: 'माँ ताप्ती की पावन परिक्रमा पदयात्रा में सहयोग प्रदान करने वाले हमारे व्यापारिक विज्ञापन सहयोगियों का हार्दिक आभार।',
    ctaTitle: 'आप भी अपने व्यापार का प्रचार करवाएँ!',
    ctaBody: 'अपनी दुकान, प्रतिष्ठान, व्यवसाय या कंपनी का विज्ञापन इस वेबसाइट पर लगवाएँ और हजारों श्रद्धालुओं तक अपनी पहचान पहुँचाएँ। ऐसे और भी डिजिटल कार्ड्स बनवाने हेतु भी संपर्क कर सकते हैं।',
    ctaContact: 'आज ही संपर्क करें',
    ctaTag: 'आपका व्यवसाय, हमारी वेबसाइट पर!',
    call: 'कॉल करें',
  },
  cover: {
    om: 'ॐ',
    title: 'माँ ताप्ती',
    subtitle: 'सम्पूर्ण परिक्रमा पदयात्रा 2027',
    tagline: 'उद्गम से समुद्र संगम तक',
    button: 'निमंत्रण खोलें',
    musicHint: 'संगीत चालू करें',
  },
  darshan: {
    jai: '॥ जय माँ ताप्ती ॥',
    title1: 'माँ ताप्ती',
    title2: 'सम्पूर्ण परिक्रमा पदयात्रा',
    badges: ['सातवाँ वर्ष', 'निःशुल्क पदयात्रा'],
    scroll: 'नीचे स्क्रॉल करें',
  },
  invite: {
    message:
      'सूर्यपुत्री माँ ताप्ती के पावन आशीर्वाद से आप सभी धर्मप्रेमी श्रद्धालुओं को माँ ताप्ती की सम्पूर्ण परिक्रमा पदयात्रा में सादर आमंत्रित किया जाता है।',
    heading: 'यात्रा विवरण',
  },
  // Poster par likhi zaroori soochna. Dikhani ho to show: true karein.
  notice: {
    show: false,
    lines: [
      'पदयात्रा में शामिल होने हेतु पंजीयन कराना आवश्यक है।',
      'सभी पदयात्रियों को 01 जनवरी दोपहर तक मुलताई पहुँचना अनिवार्य है।',
      '01 जनवरी 2027, शाम 04 बजे — पूजन व निशान यात्रा',
    ],
  },
  journey: {
    from: ['मुलताई का', 'पावन उद्गम'],
    to: ['सूरत', 'समुद्र संगम'],
    closing:
      'आइए, माँ ताप्ती की पावन परिक्रमा में सहभागी बनें। माँ ताप्ती की कृपा एवं पुण्यलाभ अर्जित करें। सभी श्रद्धालुओं का हार्दिक स्वागत है।',
    path: 'पावन परिक्रमा के दर्शन',
    artNote: 'सांकेतिक चित्र',
    replay: 'निमंत्रण पुनः देखें',
  },
};

// count: number ho to 0 se ginti wala animation chalega
export const details = [
  { label: 'प्रारंभ', value: '02 जनवरी 2027', icon: 'calendar', half: true },
  { label: 'समापन', value: '04 मार्च 2027', icon: 'flag', half: true },
  { label: 'अवधि', count: 62, suffix: ' दिवसीय पदयात्रा', icon: 'clock' },
  { label: 'कुल दूरी', prefix: 'लगभग ', count: 1800, suffix: ' किमी', icon: 'foot' },
  { label: 'राज्य', count: 3, icon: 'map', half: true },
  { label: 'पड़ाव', count: 128, icon: 'tent', half: true },
  { label: 'मार्ग', value: 'मुलताई से सूरत तक', icon: 'route' },
];

export const contact = {
  heading: 'संपर्क:',
  // pehle member ka pehla number WhatsApp + Call button par
  members: [
    { name: 'संजय (राजू) पाटनकर', phones: ['9425440540', '7999842933'] },
    { name: 'पं. सौरभ जोशी', phones: ['7415696929'] },
    { name: 'सुनील वानखेडे', phones: ['9340165507'] },
    { name: 'राजेश जैन', phones: ['9425663963'] },
    { name: 'ललित हारोडे', phones: ['9406567460'] },
  ],
  whatsappMessage:
    'जय माँ ताप्ती! मुझे माँ ताप्ती सम्पूर्ण परिक्रमा पदयात्रा 2027 के बारे में जानकारी चाहिए।',
  whatsappLabel: 'WhatsApp पर संपर्क करें',
  callLabel: 'कॉल करें',
};

export const credit = {
  lines: ['Digital Invitation by:', 'For Invitation Card, Website & More'],
  phone: '9109723694',                   // CHANGE CREATOR NUMBER HERE
};
