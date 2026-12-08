// All site copy lives here.
// IMPORTANT: names, quotes, prices, stats, history, address and contact details
// are SAMPLE CONTENT. Replace them with real information before going live.

export const currency = '$'

export const club = {
  name: 'Fitness & Sports',
  address: '24 Stadium Road, Your City',
  email: 'hello@example.com',
  phone: '+00 000 000 0000',
  hours: [
    ['Mon – Fri', '5:30 – 22:00'],
    ['Sat – Sun', '7:00 – 20:00'],
  ],
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Programs', to: '/programs' },
  { label: 'Coaches', to: '/coaches' },
  { label: 'Membership', to: '/membership' },
]

export const disciplines = [
  { name: 'Strength', tag: 'Barbell & free weights', image: 'strength', text: 'Squat, press and pull with coaching on every working set.' },
  { name: 'Conditioning', tag: 'HIIT & turf', image: 'ropes', text: 'Ropes, sleds and intervals that build a bigger engine.' },
  { name: 'Boxing', tag: 'Bags & pads', image: 'boxing', text: 'Footwork, combinations and rounds that test your focus.' },
  { name: 'Mobility', tag: 'Yoga & flow', image: 'yoga', text: 'Open up stiff joints and recover so you can train again.' },
  { name: 'Running', tag: 'Track & road', image: 'running', text: 'Technique, pacing and group runs from 5K to marathon.' },
  { name: 'Swimming', tag: 'Squad sessions', image: 'swimming', text: 'Stroke correction and structured sets in the lane.' },
]

export const sports = [
  { name: 'Basketball', meta: 'Skills · Vertical · Game IQ', image: 'basketball' },
  { name: 'Swimming', meta: 'Stroke · Starts · Endurance', image: 'swimming' },
  { name: 'Cycling', meta: 'Power · Climbing · Group rides', image: 'cycling' },
  { name: 'Running', meta: 'Speed · Form · Race prep', image: 'runners' },
  { name: 'Boxing', meta: 'Footwork · Pads · Sparring', image: 'boxing' },
]

export const stats = [
  { value: 2400, suffix: '+', label: 'Members training' },
  { value: 30, suffix: '+', label: 'Classes every week' },
  { value: 9, suffix: '', label: 'Coached programs' },
  { value: 10, suffix: ' yrs', label: 'On the floor' },
]

export const method = [
  { title: 'Assess', image: 'hero-coaches', text: 'A movement screen, a simple strength test and an honest talk about your week. No guesswork.', points: ['Movement screen', 'Baseline numbers', 'Goal setting'] },
  { title: 'Build', image: 'dumbbell-grip', text: 'Your plan layers strength, conditioning and skill, then adds load only when you have earned it.', points: ['Progressive overload', 'Technique first', '8-week blocks'] },
  { title: 'Perform', image: 'running', text: 'Test days, races and friendly competitions turn quiet training into results you can feel.', points: ['Monthly test day', 'Club events', 'Tracked progress'] },
  { title: 'Recover', image: 'meditation', text: 'Mobility, breath work and sleep coaching, because you adapt between sessions, not during them.', points: ['Recovery studio', 'Mobility flows', 'Sleep habits'] },
]

export const testimonials = [
  { name: 'Priya S.', detail: 'Member for 2 years', quote: 'I walked in unable to do a single push-up. Last month I deadlifted my bodyweight for five.' },
  { name: 'Marcus L.', detail: 'Run Club', quote: 'The coaching fixed my stride and the group fixed my excuses. First half marathon, done.' },
  { name: 'Aisha K.', detail: 'Fight Camp', quote: 'Hardest hour of my week and somehow the one I look forward to the most.' },
  { name: 'Tom R.', detail: 'Barbell Club', quote: 'Someone actually watches your reps here. My squat went up and my knee pain went away.' },
  { name: 'Nina D.', detail: 'Flow & Restore', quote: 'I came for flexibility and stayed because I finally sleep through the night.' },
]

export const categories = ['All', 'Strength', 'Conditioning', 'Mind & Body', 'Sport']

export const programs = [
  { id: 'iron-foundations', name: 'Iron Foundations', category: 'Strength', level: 'Beginner', weeks: 8, perWeek: 3, minutes: 60, intensity: 3, image: 'deadlift', blurb: 'Learn the big lifts with a coach beside you.', points: ['Squat, hinge, press and pull technique', 'Loads you can track week to week', 'Small groups of up to 8'] },
  { id: 'barbell-club', name: 'Barbell Club', category: 'Strength', level: 'Advanced', weeks: 12, perWeek: 4, minutes: 90, intensity: 5, image: 'squat', blurb: 'Serious strength blocks for people chasing numbers.', points: ['Periodised 12-week cycles', 'Video review of heavy sets', 'Peak week and max testing'] },
  { id: 'engine-room', name: 'Engine Room', category: 'Conditioning', level: 'All levels', weeks: 6, perWeek: 3, minutes: 45, intensity: 4, image: 'ropes', blurb: 'Intervals, ropes and sleds. Short and loud.', points: ['Scaled work and rest for every level', 'Heart-rate guided intervals', 'Benchmark workout every 6 weeks'] },
  { id: 'fight-camp', name: 'Fight Camp', category: 'Conditioning', level: 'Intermediate', weeks: 8, perWeek: 3, minutes: 60, intensity: 4, image: 'boxing', blurb: 'Boxing skills with fight-ready conditioning.', points: ['Footwork and combinations', 'Pad and heavy bag rounds', 'Optional controlled sparring'] },
  { id: 'flow-restore', name: 'Flow & Restore', category: 'Mind & Body', level: 'All levels', weeks: 4, perWeek: 2, minutes: 60, intensity: 2, image: 'yoga', blurb: 'Mobility and breath work to move without tightness.', points: ['Hip, spine and shoulder mobility', 'Guided breathing', 'Pairs well with any program'] },
  { id: 'core-studio', name: 'Core Studio', category: 'Mind & Body', level: 'Beginner', weeks: 6, perWeek: 2, minutes: 50, intensity: 2, image: 'pilates', blurb: 'Pilates-based control for a steady, strong middle.', points: ['Mat-based, joint friendly', 'Posture and bracing', 'Great starting point after a break'] },
  { id: 'run-club', name: 'Run Club', category: 'Sport', level: 'All levels', weeks: 10, perWeek: 3, minutes: 60, intensity: 3, image: 'runners', blurb: 'From your first 5K to your fastest marathon.', points: ['Pace groups for everyone', 'Drills and gait coaching', 'Race-day planning'] },
  { id: 'swim-squad', name: 'Swim Squad', category: 'Sport', level: 'Intermediate', weeks: 8, perWeek: 3, minutes: 60, intensity: 4, image: 'swimming', blurb: 'Structured sets and stroke work in the lane.', points: ['Stroke analysis', 'Starts and turns', 'Open-water prep sessions'] },
  { id: 'court-lab', name: 'Court Lab', category: 'Sport', level: 'Intermediate', weeks: 8, perWeek: 2, minutes: 90, intensity: 4, image: 'basketball', blurb: 'Basketball skills, jumping power and game reads.', points: ['Shooting and ball handling', 'Vertical jump training', 'Small-sided games'] },
]

export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const session = (time, programId, coach) => ({ time, programId, coach })

export const schedule = [
  [session('06:00', 'engine-room', 'Maya'), session('07:30', 'iron-foundations', 'Arjun'), session('12:15', 'core-studio', 'Lena'), session('18:00', 'barbell-club', 'Arjun'), session('19:30', 'fight-camp', 'Maya')],
  [session('06:00', 'run-club', 'Daniel'), session('09:00', 'flow-restore', 'Lena'), session('12:15', 'engine-room', 'Maya'), session('17:30', 'swim-squad', 'Daniel'), session('19:00', 'court-lab', 'Daniel')],
  [session('06:00', 'barbell-club', 'Arjun'), session('07:30', 'engine-room', 'Maya'), session('12:15', 'flow-restore', 'Lena'), session('18:00', 'iron-foundations', 'Arjun'), session('19:30', 'fight-camp', 'Maya')],
  [session('06:00', 'swim-squad', 'Daniel'), session('09:00', 'core-studio', 'Lena'), session('12:15', 'engine-room', 'Maya'), session('18:00', 'run-club', 'Daniel'), session('19:30', 'barbell-club', 'Arjun')],
  [session('06:00', 'engine-room', 'Maya'), session('07:30', 'iron-foundations', 'Arjun'), session('12:15', 'core-studio', 'Lena'), session('17:00', 'fight-camp', 'Maya'), session('18:30', 'court-lab', 'Daniel')],
  [session('07:30', 'run-club', 'Daniel'), session('09:00', 'engine-room', 'Maya'), session('10:30', 'barbell-club', 'Arjun'), session('16:00', 'flow-restore', 'Lena')],
  [session('08:00', 'swim-squad', 'Daniel'), session('10:00', 'flow-restore', 'Lena'), session('17:00', 'core-studio', 'Lena')],
]

export const coaches = [
  { name: 'Arjun Mehta', role: 'Head of Strength', image: 'coach-1', tags: ['Powerlifting', 'Technique'], bio: 'Believes a clean rep beats a heavy ugly one. Runs Iron Foundations and Barbell Club.', years: 11 },
  { name: 'Maya Torres', role: 'Conditioning Lead', image: 'coach-2', tags: ['HIIT', 'Boxing'], bio: 'Programs the intervals everyone complains about and keeps coming back for.', years: 8 },
  { name: 'Daniel Okafor', role: 'Sport Performance', image: 'coach-3', tags: ['Running', 'Swim', 'Court'], bio: 'Turns gym strength into speed on the track, in the pool and on the court.', years: 9 },
  { name: 'Lena Kovač', role: 'Mobility & Recovery', image: 'coach-4', tags: ['Yoga', 'Pilates'], bio: 'The person to see when your hips, back or sleep are holding you back.', years: 12 },
]

export const values = [
  { title: 'Coaching first', image: 'hero-coaches', text: 'Every class has a coach whose only job is to watch you move and help you do it better.' },
  { title: 'Visible progress', image: 'squat-rack', text: 'We write numbers down. Strength, pace and mobility are tested, so you know it is working.' },
  { title: 'All starting lines', image: 'turf', text: 'Every session scales. First day or tenth year, you train in the same room.' },
  { title: 'Rest is training', image: 'meditation', text: 'Recovery is on the timetable, not an afterthought for when something hurts.' },
]

export const story = [
  { year: '2016', title: 'One rack, one rower', text: 'The club opens in a small unit with two coaches and a borrowed whiteboard.' },
  { year: '2018', title: 'Run Club hits the road', text: 'Six members meet at dawn. By winter the group needs three pace leaders.' },
  { year: '2021', title: 'Pool and court', text: 'Swim Squad and Court Lab turn a strength gym into a true sports club.' },
  { year: '2024', title: 'Recovery studio', text: 'A quiet room for mobility, breath work and the habits that keep people training.' },
  { year: '2026', title: 'Ten years strong', text: 'Nine programs, thirty plus classes a week and the same rule: show up for each other.' },
]

export const gallery = [
  { image: 'dumbbell-rack', alt: 'Long rack of dumbbells on the strength floor' },
  { image: 'pullup', alt: 'Athlete doing a pull-up' },
  { image: 'turf', alt: 'Two athletes using battle ropes on the turf lane' },
  { image: 'back', alt: 'Athlete preparing for a lift, seen from behind' },
  { image: 'studio', alt: 'Bright training studio with machines and weights' },
  { image: 'stairs', alt: 'Runner climbing concrete stairs' },
  { image: 'squat-rack', alt: 'Squat racks in warm evening light' },
  { image: 'barbell-dark', alt: 'Lifter gripping a barbell in a dark room' },
  { image: 'dumbbell-grip', alt: 'Hands picking up a pair of dumbbells' },
]

export const plans = [
  { id: 'base', name: 'Base', monthly: 39, annual: 31, text: 'Train on your own schedule.', features: ['Open gym floor', '4 classes a month', 'Intro assessment', 'Lockers and showers'] },
  { id: 'performance', name: 'Performance', monthly: 69, annual: 55, featured: true, text: 'The full club experience.', features: ['Unlimited classes', 'All sport programs', 'Monthly coach check-in', 'Recovery studio twice a month'] },
  { id: 'elite', name: 'Elite', monthly: 119, annual: 95, text: 'One-to-one coaching included.', features: ['Everything in Performance', 'Weekly 1:1 session', 'Personal training plan', 'Unlimited recovery studio'] },
]

// Columns: Base, Performance, Elite
export const comparison = [
  ['Open gym floor', true, true, true],
  ['Group classes', '4 / month', 'Unlimited', 'Unlimited'],
  ['Sport programs', false, true, true],
  ['Intro assessment', true, true, true],
  ['Coach check-ins', false, 'Monthly', 'Weekly 1:1'],
  ['Recovery studio', false, '2 / month', 'Unlimited'],
  ['Personal training plan', false, false, true],
  ['Guest passes', false, '1 / month', '4 / month'],
]

export const faqs = [
  { q: 'Do I need to be fit before I join?', a: 'No. Every class is scaled, and your intro assessment tells the coach exactly where to start you.' },
  { q: 'What happens in the free week?', a: 'You get an assessment, a coach to talk to and access to any class that suits your level. No card needed.' },
  { q: 'Can I pause or cancel?', a: 'Monthly plans can be cancelled with 30 days notice. Any plan can be paused for injury or travel.' },
  { q: 'Are classes booked in advance?', a: 'Yes. Booking keeps groups small. You can cancel a spot up to two hours before class.' },
  { q: 'What should I bring?', a: 'Training shoes, a water bottle and a towel. Boxing gloves can be borrowed for your first sessions.' },
  { q: 'Do you offer team or company rates?', a: 'We do, for sports teams and companies of five or more. Send us a note through the trial form.' },
]
