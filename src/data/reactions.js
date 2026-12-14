export const categories = ['Random', 'Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil']

const baseLines = {
  'VERY WEAK': [
    ['Dei, idhu password-ah?', 'Mate, is this really a password?', 'security-wasted', 'Invitation to hackers', 'டேய், இது கடவுச்சொல்லா?'],
    ['123456 vechutu enna da panra?', 'What are you doing with 123456?', 'security-wasted', 'Open invitation', '123456 வைத்துக்கொண்டு என்ன செய்கிறாய்?'],
    ['Hacker-ku red carpet pottutiya?', 'Did you roll out a red carpet for hackers?', 'security-wasted', 'Too predictable', 'ஹேக்கருக்கு சிவப்புக் கம்பளம் விரித்துவிட்டாயா?'],
    ['Unga security-ku konjam break venum!', 'Your security needs a serious break!', 'security-wasted', 'Weak password alert', 'உங்கள் பாதுகாப்புக்கு ஓய்வு தேவை!'],
    ['Password-a illa punch dialogue-ah?', 'Is that a password or a punchline?', 'security-wasted', 'Laughably weak', 'கடவுச்சொல்லா, நகைச்சுவையா?'],
    ['Oru guess-la mudinjiduchu boss!', 'That took one guess, boss!', 'security-wasted', 'Easy to guess', 'ஒரே யூகத்தில் முடிந்துவிட்டது, பாஸ்!'],
    ['Idha vida secret-ah sollidu!', 'You might as well say it out loud!', 'security-wasted', 'Not a secret', 'இதைவிட ரகசியமாகச் சொல்லிவிடு!'],
    ['Security-ku oru nimisham mouna anjali.', 'A moment of silence for security.', 'security-wasted', 'Security down', 'பாதுகாப்புக்காக ஒரு நிமிடம் மௌன அஞ்சலி.'],
  ],
  WEAK: [
    ['What bro, very wrong bro!', 'This needs a little more thought.', 'confused', 'Needs improvement', 'என்ன தம்பி, இது ரொம்பத் தவறு!'],
    ['Thambi, konjam yosichu vai da!', 'Think a little more before setting it.', 'confused', 'Needs a rethink', 'தம்பி, இன்னும் கொஞ்சம் யோசித்து வை!'],
    ['Innum konjam effort podu!', 'Give it a little more effort!', 'confused', 'Almost a start', 'இன்னும் கொஞ்சம் முயற்சி செய்!'],
    ['Security level romba kammi boss.', 'Security level is a little too low.', 'confused', 'Low security', 'பாதுகாப்பு நிலை ரொம்பக் குறைவு, பாஸ்.'],
    ['Password-ku makeover thevai!', 'This password could use a makeover!', 'confused', 'Needs a refresh', 'கடவுச்சொல்லுக்கு ஒரு மாற்றம் தேவை!'],
    ['Konjam twist panni paaru!', 'Try giving it a better twist!', 'confused', 'Try more variety', 'கொஞ்சம் மாற்றிப் பார்த்தால் என்ன?'],
    ['Idhu konjam easy-ah irukke?', 'This feels a little easy to guess.', 'confused', 'Predictable', 'இது கொஞ்சம் எளிதாக யூகிக்கலாமே?'],
    ['Thambi, innum oru chance kudunga!', 'Give it one more chance!', 'confused', 'Back to the drawing board', 'தம்பி, இன்னொரு வாய்ப்பு கொடுங்கள்!'],
  ],
  FAIR: [
    ['Enakku oru chance kudunga!', 'Give your password one more chance!', 'thinking', 'Getting there', 'எனக்கு இன்னொரு வாய்ப்பு கொடுங்கள்!'],
    ['Paravala, improve pannalam!', 'Not bad; we can improve it!', 'thinking', 'A decent start', 'பரவாயில்லை, இன்னும் மேம்படுத்தலாம்!'],
    ['Starting nalla irukku!', 'You are off to a good start!', 'thinking', 'Promising start', 'தொடக்கம் நன்றாக இருக்கிறது!'],
    ['Innum konjam strong-ah pannu!', 'Make it a little stronger!', 'thinking', 'Almost there', 'இன்னும் கொஞ்சம் வலுவாக்குங்கள்!'],
    ['Idhu parava illa, aana innum better-aagalam.', 'It is okay, but it can get better.', 'thinking', 'Room to improve', 'இது பரவாயில்லை, இன்னும் சிறப்பாகலாம்.'],
    ['Vazhiyila irukka, continue pannu!', 'You are on the way; keep going!', 'thinking', 'On the right path', 'சரியான வழியில் இருக்கிறீர்கள், தொடருங்கள்!'],
    ['Innum sila characters serthukkalaam!', 'A few more characters could help!', 'thinking', 'Add more length', 'இன்னும் சில எழுத்துகளைச் சேர்க்கலாம்!'],
    ['Nalla attempt... upgrade pannuvom!', 'Good attempt; let us upgrade it!', 'thinking', 'Good effort', 'நல்ல முயற்சி... இன்னும் மேம்படுத்துவோம்!'],
  ],
  STRONG: [
    ['Whistle Podu!', 'That is a strong password!', 'victory', 'Strong move', 'விசில் போடு! கடவுச்சொல் வலுவாக இருக்கிறது!'],
    ['Vera level security!', 'Security at another level!', 'victory', 'Nicely protected', 'வேற லெவல் பாதுகாப்பு!'],
    ['Semma password, boss!', 'Excellent password, boss!', 'victory', 'Strong choice', 'அருமையான கடவுச்சொல், பாஸ்!'],
    ['Hacker-ku konjam kashtam!', 'That will slow a guesser down!', 'victory', 'Solid defense', 'இதை யூகிக்க ஹேக்கருக்குக் கொஞ்சம் கஷ்டம்!'],
    ['Mass-ah irukku!', 'Now that has some style!', 'victory', 'Looking strong', 'மாஸாக இருக்கிறது!'],
    ['Password game nalla irukku!', 'Your password game is on point!', 'victory', 'Great work', 'கடவுச்சொல் தேர்வு நன்றாக இருக்கிறது!'],
    ['Adhaane! Ippo super!', 'That is more like it!', 'victory', 'Improved', 'அதுதான்! இப்போது சூப்பர்!'],
    ['Security team-ku santhosham!', 'The security team approves!', 'victory', 'Good protection', 'பாதுகாப்புக் குழுவுக்கு மகிழ்ச்சி!'],
  ],
  'VERY STRONG': [
    ['Fort Knox security-ah?', 'Is this Fort Knox security?', 'victory', 'Excellent strength', 'கோட்டையைப் போலப் பாதுகாப்பா?'],
    ['Hacker: naan varala!', 'Hacker: I am not coming!', 'victory', 'Serious defense', 'ஹேக்கர்: நான் வரவில்லை!'],
    ['Thalapathy level security!', 'Security at superstar level!', 'victory', 'Peak password energy', 'தளபதி அளவிலான பாதுகாப்பு!'],
    ['Vera maari irukkiye!', 'You are in a league of your own!', 'victory', 'Impressive strength', 'வேற மாதிரி இருக்கிறீர்களே!'],
    ['Security department proud of you!', 'The security team is proud of you!', 'victory', 'Top-tier effort', 'பாதுகாப்புக் குழு உங்களைப் பாராட்டுகிறது!'],
    ['Idha guess panna PhD venum!', 'You would need a PhD to guess that!', 'victory', 'Hard to guess', 'இதை யூகிக்க முனைவர் பட்டம் வேண்டும்!'],
    ['Hacker-ku leave letter ready!', 'The hacker is drafting a leave request!', 'victory', 'Rock solid', 'ஹேக்கர் விடுப்புக் கடிதம் எழுதுகிறார்!'],
    ['Password master class, anna!', 'That is a password master class!', 'victory', 'Outstanding', 'கடவுச்சொல்லில் ஒரு மாஸ்டர் கிளாஸ், அண்ணா!'],
  ],
}

const extras = {
  'VERY WEAK': [
    ['Idha paatha hacker sirikkiraan!', 'A guesser would spot this quickly.', 'இதைப் பார்த்தால் ஹேக்கர் சிரிப்பார்!'], ['Password-ku security kaaval illa!', 'This needs much better protection.', 'கடவுச்சொல்லுக்குப் பாதுகாப்பே இல்லை!'], ['Konjam secret-a vechuko boss!', 'Keep it a little more secret, boss.', 'கொஞ்சம் ரகசியமாக வைத்துக்கொள்ளுங்கள்!'], ['Guess panna romba easy!', 'This one is very easy to guess.', 'இதை யூகிப்பது மிகவும் எளிது!'], ['Idhu lock illa, open gate!', 'This is an open gate, not a lock.', 'இது பூட்டல்ல, திறந்த வாசல்!'], ['Password-ku leave kuduthutiya?', 'Did you give your password the day off?', 'கடவுச்சொல்லுக்கு விடுமுறை கொடுத்துவிட்டீர்களா?'], ['Hacker-ku invitation anupitiya?', 'Did you send the guesser an invitation?', 'ஹேக்கருக்கு அழைப்பிதழ் அனுப்பிவிட்டீர்களா?'], ['Security inga kaanom boss!', 'Security seems to be missing here.', 'இங்கே பாதுகாப்பைக் காணோமே, பாஸ்!'], ['Idhu secret-a irukka chance illa!', 'There is little chance this stays secret.', 'இது ரகசியமாக இருக்க வாய்ப்பே இல்லை!'], ['Oru click-la kandupidichiduvanga!', 'A quick guess could uncover this.', 'ஒரு விரைவு யூகத்தில் கண்டுபிடித்துவிடுவார்கள்!'], ['Konjam yosichu password vai!', 'Pause and choose a safer password.', 'சற்று யோசித்து பாதுகாப்பான கடவுச்சொல் வையுங்கள்!'], ['Idhu password-oda short film!', 'This password barely gets a scene.', 'இது கடவுச்சொல்லின் குறும்படம்!'],
  ],
  WEAK: [
    ['Parava illa, aana konjam improve pannu!', 'A start, but give it more variety.', 'பரவாயில்லை, இன்னும் கொஞ்சம் மேம்படுத்துங்கள்!'], ['Password-ku konjam twist venum!', 'This password could use a twist.', 'கடவுச்சொல்லுக்கு ஒரு திருப்பம் தேவை!'], ['Guess panna easy-a irukkum pola!', 'It may still be easy to guess.', 'இன்னும் எளிதாக யூகிக்கலாம் போலிருக்கிறது!'], ['Innum rendu step mela ponga!', 'Take this a couple of steps further.', 'இன்னும் சில படிகள் முன்னேறுங்கள்!'], ['Password-ku konjam style serunga!', 'Add a little more variety to it.', 'கடவுச்சொல்லில் இன்னும் மாறுபாடு சேருங்கள்!'], ['Thirumba try pannunga boss!', 'Give it another try, boss.', 'மீண்டும் முயற்சி செய்யுங்கள், பாஸ்!'], ['Length konjam increase pannalaam!', 'A little more length would help.', 'இன்னும் கொஞ்சம் நீளமாக்கலாம்!'], ['Oru word mattum pothaadhu!', 'One familiar word may not be enough.', 'ஒரு பரிச்சயமான சொல் மட்டும் போதாது!'], ['Innum unique-a yosikkalaam!', 'Try making it more unique.', 'இன்னும் தனித்துவமாக யோசிக்கலாம்!'], ['Account-ku stronger lock podu!', 'Give this account a stronger lock.', 'கணக்குக்கு வலுவான பூட்டு போடுங்கள்!'], ['Konjam surprise element serunga!', 'Add a few less predictable choices.', 'கணிக்க முடியாத சில தேர்வுகளைச் சேருங்கள்!'], ['Idha konjam kashtama maathunga!', 'Make this harder to guess.', 'இதை யூகிக்கக் கடினமாக மாற்றுங்கள்!'],
  ],
  FAIR: [
    ['Nalla direction, konjam length seru!', 'Good direction; add some length.', 'நல்ல திசை, இன்னும் நீளம் சேருங்கள்!'], ['Password upgrade nadakkattum!', 'Let us give this a small upgrade.', 'கடவுச்சொல்லை இன்னும் மேம்படுத்துவோம்!'], ['Konjam variety-na semma aagum!', 'A little more variety would help.', 'இன்னும் கொஞ்சம் மாறுபாடு சேர்த்தால் நன்று!'], ['Nalla try, continue pannunga!', 'Nice try; keep improving.', 'நல்ல முயற்சி, தொடர்ந்து மேம்படுத்துங்கள்!'], ['Innum oru layer safety seru!', 'Add one more layer of safety.', 'மேலும் ஒரு பாதுகாப்பு அடுக்கைச் சேருங்கள்!'], ['Romba pakkathula irukkeenga!', 'You are getting close to a stronger choice.', 'வலுவான தேர்வுக்கு அருகில் இருக்கிறீர்கள்!'], ['Passphrase-a konjam perusa pannu!', 'Make that passphrase a little longer.', 'கடவுச்சொற்றொடரை இன்னும் நீளமாக்குங்கள்!'], ['Nalla foundation, boss!', 'That is a decent foundation, boss.', 'நல்ல அடித்தளம், பாஸ்!'], ['Account-ku nalla kavalan!', 'Give the account a stronger guard.', 'கணக்குக்கு நல்ல காவல் அமைக்குங்கள்!'], ['Unique-a irundha innum nalladhu!', 'Unique passwords work better for each account.', 'ஒவ்வொரு கணக்குக்கும் தனித்த கடவுச்சொல் நல்லது!'], ['Ithu improve aagudhu!', 'This is moving in a better direction.', 'இது முன்னேறிக்கொண்டிருக்கிறது!'], ['Nalla password pakkam pogudhu!', 'You are moving toward a better password.', 'நல்ல கடவுச்சொல்லை நோக்கிச் செல்கிறீர்கள்!'],
  ],
  STRONG: [
    ['Account nalla lock panniteenga!', 'You have given the account a good lock.', 'கணக்குக்கு நல்ல பூட்டு போட்டுவிட்டீர்கள்!'], ['Password choice mass!', 'That is a strong password choice.', 'வலுவான கடவுச்சொல் தேர்வு!'], ['Security-ku whistle podunga!', 'That deserves a security cheer.', 'பாதுகாப்புக்கு விசில் போடுங்கள்!'], ['Nalla variety, nalla safety!', 'Good variety adds useful protection.', 'நல்ல மாறுபாடு, நல்ல பாதுகாப்பு!'], ['Guess panna konjam neram aagum!', 'This should take more effort to guess.', 'இதை யூகிக்க இன்னும் முயற்சி தேவை!'], ['Unique-a vechurunga!', 'Keep it unique for this account.', 'இந்தக் கணக்குக்கு மட்டும் தனியாக வைத்திருங்கள்!'], ['Password manager-la safe-a vai!', 'Store it safely in a password manager.', 'கடவுச்சொல் மேலாளரில் பாதுகாப்பாக வையுங்கள்!'], ['Intha password-ku mass entry!', 'This password makes a strong entrance.', 'இந்தக் கடவுச்சொல்லுக்கு மாஸ் என்ட்ரி!'], ['Nalla protection set aagiduchu!', 'You have built a good layer of defense.', 'நல்ல பாதுகாப்பை அமைத்துவிட்டீர்கள்!'], ['Ippo account safe side-la!', 'The account is in a better place now.', 'இப்போது கணக்கு பாதுகாப்பான நிலையில்!'], ['Strong-a irukku, reuse pannadhe!', 'Strong choice; do not reuse it elsewhere.', 'வலுவாக உள்ளது; வேறெங்கும் பயன்படுத்தாதீர்கள்!'], ['Security team thumbs up!', 'The security team gives it a thumbs-up.', 'பாதுகாப்புக் குழுவின் பாராட்டு!'],
  ],
  'VERY STRONG': [
    ['Password-oda power vera!', 'That is a very strong password.', 'கடவுச்சொல்லின் வலிமை வேற லெவல்!'], ['Thalapathy entry maari strong!', 'A strong entrance, superstar style.', 'தளபதி என்ட்ரி போல வலுவாக!'], ['Guess panna romba tough!', 'This looks difficult to guess.', 'இதை யூகிப்பது மிகவும் கடினம்!'], ['Idhu mass protection!', 'That is impressive protection.', 'இது மாஸ் பாதுகாப்பு!'], ['Unique-a use pannunga, boss!', 'Keep it unique, boss.', 'தனியாகப் பயன்படுத்துங்கள், பாஸ்!'], ['Password manager-ku ready!', 'Ready to store in your password manager.', 'கடவுச்சொல் மேலாளரில் வைக்கத் தயார்!'], ['Account-ku super kavacham!', 'A strong guard for the account.', 'கணக்குக்கு வலுவான கவசம்!'], ['Semma security setup!', 'That is a great security setup.', 'அருமையான பாதுகாப்பு அமைப்பு!'], ['Guess panna guesser yosippaan!', 'A guesser would need to work hard.', 'யூகிப்பவர் கடுமையாக யோசிக்க வேண்டும்!'], ['Vera level password, anna!', 'That is next-level password work.', 'வேற லெவல் கடவுச்சொல், அண்ணா!'], ['Victory whistle unga side!', 'The security win goes to you.', 'பாதுகாப்பு வெற்றி உங்கள் பக்கம்!'], ['Un account-ku super guard!', 'That is a strong guard for your account.', 'உங்கள் கணக்குக்கு அருமையான காவல்!'],
  ],
}

const categoryFace = { Thalapathy: 'star', TVK: 'leader', 'Vijay Cinema': 'hero', Vadivelu: 'comedian', Rajini: 'mass', Goundamani: 'duo', 'General Tamil': 'meme' }
const randomCategory = ['Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil']
const build = (strength, entry, index) => ({ ta: entry[0], tanglish: entry[0], en: entry[1], taNative: entry.length > 4 ? entry[4] : entry[2], mood: entry.length > 4 ? entry[2] : 'reaction', reactionLabel: entry.length > 4 ? entry[3] : 'Tamil reaction', strength, faces: categoryFace, id: `${strength}-${index}` })

export const reactions = Object.fromEntries(Object.entries(baseLines).map(([strength, entries]) => [strength, entries.map((entry, index) => build(strength, entry, index))]))
export const captionVariants = Object.fromEntries(Object.keys(baseLines).map((strength) => [strength, [...baseLines[strength], ...extras[strength]].map((entry, index) => build(strength, entry, index))]))

const personalityRoasts = {
  'VERY WEAK': [
    ['Password-a idhu? Bro, enna idhu?', 'BRO WHAT IS THIS?'],
    ['Hackers already celebrate pannitu irukkaanga!', 'HACKERS ARE ALREADY CELEBRATING.'],
    ['Indha password-ku lawyer venum boss!', 'THIS PASSWORD NEEDS A LAWYER.'],
    ['Kuzhandhai kooda easy-ah guess pannidum!', 'EVEN A TODDLER COULD GUESS THIS.'],
  ],
  WEAK: [
    ['Vaazhkai full-ah idha nambi vechurukkiya?', 'BRO IS TRUSTING HIS ENTIRE LIFE TO THIS?'],
    ['Cybersecurity chat-la irundhu veliya pochu!', 'CYBERSECURITY LEFT THE CHAT.'],
    ['Idhu password illa, open invitation!', "THIS IS NOT A PASSWORD. IT'S AN INVITATION."],
  ],
  FAIR: [
    ['Nalla improve aagudhu, continue pannu!', "YOU'RE GETTING THERE."],
    ['Paravala boss, aana vera level illa!', 'NOT BAD, NOT GREAT.'],
    ['Hackers rendu thadava yosikka vendiyirukkum!', 'HACKERS MIGHT NEED A SECOND.'],
  ],
  STRONG: [
    ['Okay boss, unna paakrom!', 'OKAY, WE SEE YOU!'],
    ['Idhu nijamaave nalla irukku!', "THAT'S ACTUALLY PRETTY GOOD."],
    ['Security game semma strong aagudhu!', 'SECURITY GAME IS GETTING STRONG.'],
  ],
  'VERY STRONG': [
    ['Absolute legend, vera level!', 'ABSOLUTE LEGEND.'],
    ['Nee vera maari build aagirukka!', 'BUILT DIFFERENT.'],
    ['Security council full approval!', 'THE SECURITY COUNCIL APPROVES.'],
  ],
}

for (const [strength, lines] of Object.entries(personalityRoasts)) {
  lines.forEach(([tanglish, en], index) => {
    for (const item of [reactions[strength][index], captionVariants[strength][index]]) {
      Object.assign(item, { ta: tanglish, tanglish, en, taNative: tanglish })
    }
  })
}

export function chooseReaction(strength, category = 'Random', previousId = '') {
  const group = captionVariants[strength] || captionVariants['VERY WEAK']
  let candidates = group.filter((item) => item.id !== previousId)
  if (!candidates.length) candidates = group
  const item = candidates[Math.floor(Math.random() * candidates.length)] || group[0]
  const chosenCategory = category === 'Random' ? randomCategory[Math.floor(Math.random() * randomCategory.length)] : category
  return { ...item, category: chosenCategory }
}
