// Only locally hosted images with a checked source and reuse status go here.
const photographs = {
  Thalapathy: [
    { image: '/memes/vijay/vijay-event-10.jpg', file: '10', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_10.jpg' },
    { image: '/memes/vijay/vijay-event-11.jpg', file: '11', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_11.jpg' },
    { image: '/memes/vijay/vijay-event-12.jpg', file: '12', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_12.jpg' },
    { image: '/memes/vijay/vijay-event-13.jpg', file: '13', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_13.jpg' },
    { image: '/memes/vijay/vijay-event-14.jpg', file: '14', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_14.jpg' },
    { image: '/memes/vijay/vijay-event-15.jpg', file: '15', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_15.jpg' },
    { image: '/memes/vijay/vijay-event-16.jpg', file: '16', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_16.jpg' },
    { image: '/memes/vijay/vijay-event-17.jpg', file: '17', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_17.jpg' },
    { image: '/memes/vijay/vijay-us-consulate.jpg', file: '18', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_18.jpg' },
    { image: '/memes/vijay/vijay-event-19.jpg', file: '19', source: 'https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_19.jpg' },
  ].map((photo) => ({ ...photo, license: 'Public domain · U.S. Department of State work', credit: 'U.S. Consulate General Chennai', alt: `Actor Vijay at a 2013 public event in Chennai (photo ${photo.file})`, mood: 'public event' })),
  TVK: {
    image: '/memes/tvk/venkataramanan-tvk.png',
    source: 'https://commons.wikimedia.org/wiki/File:P._Venkataramanan-TVK.png',
    license: 'CC0 1.0',
    licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    credit: 'P. Venkataramanan · image sourced from TVK website',
    alt: 'P. Venkataramanan in an image sourced from the TVK website',
    mood: 'public figure',
  },
  Rajini: [
    { image: '/memes/rajini/rajinikanth-airport.jpg', source: 'https://commons.wikimedia.org/wiki/File:Rajinikanth_snapped_at_the_airport.jpg', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', credit: 'Bollywood Hungama', alt: 'Rajinikanth photographed at Mumbai airport, October 2024', mood: 'airport photograph' },
    { image: '/memes/rajini/rajinikanth-may-2018.jpg', source: 'https://commons.wikimedia.org/wiki/File:Rajinikanth_(May,_2018).jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', credit: 'Paulsrajan', alt: 'Rajinikanth at a public appearance in May 2018', mood: 'public appearance' },
    { image: '/memes/rajini/rajinikanth-felicitates-writer-kalaignanam.jpg', source: 'https://commons.wikimedia.org/wiki/File:Rajinikanth_Felicitates_Writer_Kalaignanam.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', credit: 'Dani Charles · Silverscreen Media Inc.', alt: 'Rajinikanth felicitating writer Kalaignanam at an event', mood: 'public event' },
    { image: '/memes/rajini/rajinikanth-at-the-inauguration-of-mgr-statue.jpg', source: 'https://commons.wikimedia.org/wiki/File:Rajinikanth_at_the_Inauguration_of_MGR_Statue.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', credit: 'Dani Charles · Silverscreen Media Inc.', alt: 'Rajinikanth at the inauguration of an MGR statue', mood: 'public event' },
    { image: '/memes/rajini/rajinikanth-during-audio-release-of-robot.jpg', source: 'https://commons.wikimedia.org/wiki/File:Rajinikanth_during_audio_release_of_robot.jpg', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', credit: 'Bollywood Hungama', alt: 'Rajinikanth at an audio release event for Robot', mood: 'public event' },
  ],
}

export const memeCategories = ['Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil']

export function memeForReaction(reaction, category) {
  const photoList = photographs[category] ? (Array.isArray(photographs[category]) ? photographs[category] : [photographs[category]]) : []
  const strengthOffset = { 'VERY WEAK': 0, WEAK: 1, FAIR: 2, STRONG: 3, 'VERY STRONG': 4 }[reaction?.strength] ?? 0
  const captionIndex = Number(reaction?.id?.split('-').at(-1)) || 0
  const requestedPhoto = reaction?.galleryPhotoIndex ?? (category === 'Thalapathy' ? 8 : category === 'Rajini' ? 0 : captionIndex + strengthOffset)
  const photo = photoList.length ? photoList[requestedPhoto % photoList.length] : undefined
  const uploadFolder = category === 'Thalapathy' || category === 'Vijay Cinema' ? 'public/memes/vijay/' : category === 'TVK' ? 'public/memes/tvk/' : `public/memes/${category.toLowerCase()}/`
  return {
    id: reaction?.id,
    category,
    strength: reaction?.strength || 'FAIR',
    image: photo?.image || '',
    tamilCaption: reaction?.taNative || 'கடவுச்சொல்லைச் சோதியுங்கள்!',
    tanglishCaption: reaction?.tanglish || reaction?.ta || 'Password check pannunga!',
    englishCaption: reaction?.en || 'Your password reaction is ready.',
    source: photo?.source || '',
    license: photo?.license || '',
    licenseUrl: photo?.licenseUrl || '',
    credit: photo?.credit || '',
    alt: photo?.alt || '',
    mood: photo?.mood || 'reaction',
    uploadFolder,
  }
}
