// ============================================================
//  NAYA VIGYAPAN JODNA:
//  1) Card ki photo  src/assets/ads/  mein daalein (.webp, 300 KB se kam, taaki jaldi khule)
//  2) Neeche list mein ek entry copy karke badlein
//  Kram (order) yahi rahega. Band karna ho to active: false
// ============================================================
const files = import.meta.glob('../assets/ads/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' });

const list = [
  { id: 'sarthak-metals', name: 'सार्थक मेटल्स', image: 'sarthak-metals.webp', phone: '9425440497', active: true, link: '' },
  { id: 'new-jain-bartan', name: 'न्यू जैन बर्तन भण्डार', image: 'new-jain-bartan-bhandar.webp', phone: '9425659440', active: true, link: '' },
  { id: 'dynamic-solution-classes', name: 'Dynamic Solution Classes', image: 'dynamic-solution-classes.webp', phone: '8103332901', active: true, link: '' },
  { id: 'shri-tapi-auto', name: 'श्री तापी आटो इलेक्ट्रिकस', image: 'shri-tapi-auto-electrics.webp', phone: '9424481210', active: true, link: '' },
  { id: 'kabir-tyre', name: 'Kabir Tyre & Alignment', image: 'kabir-tyre.webp', phone: '9425685268', active: true, link: '' },
  { id: 'yadav-kendra', name: 'Yadav Krashi Seva Kendra & Shree Krishna Bikaner Sweets', image: 'yadav-kendra.webp', phone: '9301273018', active: true, link: '' },
];

export const ads = list.filter((a) => a.active).map((a) => ({ ...a, src: files[`../assets/ads/${a.image}`] })).filter((a) => a.src);
