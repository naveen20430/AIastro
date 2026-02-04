const express = require('express');
const router = express.Router();

// Zodiac signs data with Hindi names
const zodiacSigns = [
  { name: 'Aries', hindi_name: 'मेष', dates: 'Mar 21 - Apr 19', element: 'Fire', ruling_planet: 'Mars' },
  { name: 'Taurus', hindi_name: 'वृषभ', dates: 'Apr 20 - May 20', element: 'Earth', ruling_planet: 'Venus' },
  { name: 'Gemini', hindi_name: 'मिथुन', dates: 'May 21 - Jun 20', element: 'Air', ruling_planet: 'Mercury' },
  { name: 'Cancer', hindi_name: 'कर्क', dates: 'Jun 21 - Jul 22', element: 'Water', ruling_planet: 'Moon' },
  { name: 'Leo', hindi_name: 'सिंह', dates: 'Jul 23 - Aug 22', element: 'Fire', ruling_planet: 'Sun' },
  { name: 'Virgo', hindi_name: 'कन्या', dates: 'Aug 23 - Sep 22', element: 'Earth', ruling_planet: 'Mercury' },
  { name: 'Libra', hindi_name: 'तुला', dates: 'Sep 23 - Oct 22', element: 'Air', ruling_planet: 'Venus' },
  { name: 'Scorpio', hindi_name: 'वृश्चिक', dates: 'Oct 23 - Nov 21', element: 'Water', ruling_planet: 'Pluto' },
  { name: 'Sagittarius', hindi_name: 'धनु', dates: 'Nov 22 - Dec 21', element: 'Fire', ruling_planet: 'Jupiter' },
  { name: 'Capricorn', hindi_name: 'मकर', dates: 'Dec 22 - Jan 19', element: 'Earth', ruling_planet: 'Saturn' },
  { name: 'Aquarius', hindi_name: 'कुम्भ', dates: 'Jan 20 - Feb 18', element: 'Air', ruling_planet: 'Uranus' },
  { name: 'Pisces', hindi_name: 'मीन', dates: 'Feb 19 - Mar 20', element: 'Water', ruling_planet: 'Neptune' }
];

// Get all zodiac signs
router.get('/signs', (req, res) => {
  res.json(zodiacSigns);
});

// Get specific zodiac sign
router.get('/signs/:sign', (req, res) => {
  const sign = req.params.sign.toLowerCase();
  const zodiacSign = zodiacSigns.find(s => s.name.toLowerCase() === sign);
  
  if (!zodiacSign) {
    return res.status(404).json({ error: 'Zodiac sign not found' });
  }
  
  res.json(zodiacSign);
});

// Determine zodiac sign from birth date
router.post('/determine-sign', (req, res) => {
  const { birthDate } = req.body;
  
  if (!birthDate) {
    return res.status(400).json({ error: 'Birth date is required' });
  }
  
  const date = new Date(birthDate);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  let sign = '';
  
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) sign = 'Aries';
  else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) sign = 'Taurus';
  else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) sign = 'Gemini';
  else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) sign = 'Cancer';
  else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) sign = 'Leo';
  else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) sign = 'Virgo';
  else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) sign = 'Libra';
  else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) sign = 'Scorpio';
  else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) sign = 'Sagittarius';
  else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) sign = 'Capricorn';
  else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) sign = 'Aquarius';
  else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) sign = 'Pisces';
  
  const zodiacSign = zodiacSigns.find(s => s.name === sign);
  
  res.json({
    birthDate,
    sign: zodiacSign
  });
});

// Get zodiac sign with Hindi name
router.get('/signs/:sign/hindi', (req, res) => {
  const sign = req.params.sign.toLowerCase();
  const zodiacSign = zodiacSigns.find(s => s.name.toLowerCase() === sign);
  
  if (!zodiacSign) {
    return res.status(404).json({ error: 'Zodiac sign not found' });
  }
  
  res.json({
    english: zodiacSign.name,
    hindi: zodiacSign.hindi_name,
    display: `${zodiacSign.name} (${zodiacSign.hindi_name})`,
    ...zodiacSign
  });
});

module.exports = router;