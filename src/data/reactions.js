export const categories = ['Random', 'Thalapathy', 'TVK', 'Vijay Cinema', 'Vadivelu', 'Rajini', 'Goundamani', 'General Tamil']

const lines = {
  'VERY WEAK': [
    ['Dei, idhu password-ah?', 'Mate, is this really a password?', 'security-wasted', 'Invitation to hackers'],
    ['123456 vechutu enna da panra?', 'What are you doing with 123456?', 'security-wasted', 'Open invitation'],
    ['Hacker-ku red carpet pottutiya?', 'Did you roll out a red carpet for hackers?', 'security-wasted', 'Too predictable'],
    ['Unga security-ku konjam break venum!', 'Your security needs a serious break!', 'security-wasted', 'Weak password alert'],
    ['Password-a illa punch dialogue-ah?', 'Is that a password or a punchline?', 'security-wasted', 'Laughably weak'],
    ['Oru guess-la mudinjiduchu boss!', 'That took one guess, boss!', 'security-wasted', 'Easy to guess'],
    ['Idha vida secret-ah sollidu!', 'You might as well say it out loud!', 'security-wasted', 'Not a secret'],
    ['Security-ku oru nimisham mouna anjali.', 'A moment of silence for security.', 'security-wasted', 'Security down'],
  ],
  WEAK: [
    ['What bro, very wrong bro!', 'This needs a little more thought.', 'confused', 'Needs improvement'],
    ['Thambi, konjam yosichu vai da!', 'Think a little more before setting it.', 'confused', 'Needs a rethink'],
    ['Innum konjam effort podu!', 'Give it a little more effort!', 'confused', 'Almost a start'],
    ['Security level romba kammi boss.', 'Security level is a little too low.', 'confused', 'Low security'],
    ['Password-ku makeover thevai!', 'This password could use a makeover!', 'confused', 'Needs a refresh'],
    ['Konjam twist panni paaru!', 'Try giving it a better twist!', 'confused', 'Try more variety'],
    ['Idhu konjam easy-ah irukke?', 'This feels a little easy to guess.', 'confused', 'Predictable'],
    ['Thambi, innum oru chance kudunga!', 'Give it one more chance!', 'confused', 'Back to the drawing board'],
  ],
  FAIR: [
    ['Enakku oru chance kudunga!', 'Give your password one more chance!', 'thinking', 'Getting there'],
    ['Paravala, improve pannalam!', 'Not bad; we can improve it!', 'thinking', 'A decent start'],
    ['Starting nalla irukku!', 'You are off to a good start!', 'thinking', 'Promising start'],
    ['Innum konjam strong-ah pannu!', 'Make it a little stronger!', 'thinking', 'Almost there'],
    ['Idhu parava illa, aana innum better-aagalam.', 'It is okay, but it can get better.', 'thinking', 'Room to improve'],
    ['Vazhiyila irukka, continue pannu!', 'You are on the way; keep going!', 'thinking', 'On the right path'],
    ['Innum sila characters serthukkalaam!', 'A few more characters could help!', 'thinking', 'Add more length'],
    ['Nalla attempt... upgrade pannuvom!', 'Good attempt; let us upgrade it!', 'thinking', 'Good effort'],
  ],
  STRONG: [
    ['Whistle Podu!', 'That is a strong password!', 'victory', 'Strong move'],
    ['Vera level security!', 'Security at another level!', 'victory', 'Nicely protected'],
    ['Semma password, boss!', 'Excellent password, boss!', 'victory', 'Strong choice'],
    ['Hacker-ku konjam kashtam!', 'That will slow a guesser down!', 'victory', 'Solid defense'],
    ['Mass-ah irukku!', 'Now that has some style!', 'victory', 'Looking strong'],
    ['Password game nalla irukku!', 'Your password game is on point!', 'victory', 'Great work'],
    ['Adhaane! Ippo super!', 'That is more like it!', 'victory', 'Improved'],
    ['Security team-ku santhosham!', 'The security team approves!', 'victory', 'Good protection'],
  ],
  'VERY STRONG': [
    ['Fort Knox security-ah?', 'Is this Fort Knox security?', 'victory', 'Excellent strength'],
    ['Hacker: naan varala!', 'Hacker: I am not coming!', 'victory', 'Serious defense'],
    ['Thalapathy level security!', 'Security at superstar level!', 'victory', 'Peak password energy'],
    ['Vera maari irukkiye!', 'You are in a league of your own!', 'victory', 'Impressive strength'],
    ['Security department proud of you!', 'The security team is proud of you!', 'victory', 'Top-tier effort'],
    ['Idha guess panna PhD venum!', 'You would need a PhD to guess that!', 'victory', 'Hard to guess'],
    ['Hacker-ku leave letter ready!', 'The hacker is drafting a leave request!', 'victory', 'Rock solid'],
    ['Password master class, anna!', 'That is a password master class!', 'victory', 'Outstanding'],
  ],
}

const categoryFace = { 'Thalapathy': 'star', TVK: 'leader', 'Vijay Cinema': 'hero', Vadivelu: 'comedian', Rajini: 'mass', Goundamani: 'duo', 'General Tamil': 'meme' }
export const reactions = Object.fromEntries(Object.entries(lines).map(([strength, entries]) => [strength, entries.map(([ta, en, mood, category]) => ({ ta, en, mood, category, strength, faces: categoryFace }))]))

export function chooseReaction(strength, category = 'Random', previousId = '') {
  const group = reactions[strength] || reactions['VERY WEAK']
  const candidates = group.filter((item) => `${strength}-${item.ta}` !== previousId)
  const item = candidates[Math.floor(Math.random() * candidates.length)] || group[0]
  return { ...item, id: `${strength}-${item.ta}`, category: category === 'Random' ? ['Vadivelu', 'Rajini', 'Goundamani', 'General Tamil'][Math.floor(Math.random() * 4)] : category }
}
