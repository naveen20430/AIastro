const express = require('express');
const { Configuration, OpenAIApi } = require('openai');
const router = express.Router();

// Initialize AI clients
let openai = null;
if (process.env.OPENAI_API_KEY) {
  const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
  });
  openai = new OpenAIApi(configuration);
}

// AI model selection
const getAIResponse = async (prompt, model = 'auto') => {
  try {
    if (openai) {
      const response = await openai.createChatCompletion({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 1000,
        temperature: 0.7,
      });
      return response.data.choices[0].message.content;
    } else {
      // Demo mode - return sample responses when no API key is configured
      console.log('Demo mode: No AI API key configured, returning sample response');
      return getDemoResponse(prompt);
    }
  } catch (error) {
    console.error('AI API Error:', error);
    // Fallback to demo mode on error
    return getDemoResponse(prompt);
  }
};

// Demo responses for testing without API keys
const getDemoResponse = (prompt) => {
  if (prompt.includes('horoscope') || prompt.includes('Horoscope')) {
    return `आज का दिन आपके लिए बहुत शुभ है। Today brings a wonderful blend of cosmic energy and earthly wisdom. The stars align to support your personal growth and creative endeavors. In love, Venus encourages open communication and deeper connections. Career-wise, Jupiter's influence suggests new opportunities may present themselves - stay alert and trust your intuition. For wellness, the moon's gentle energy reminds you to balance activity with rest. Remember, you have the power to shape your destiny through positive thoughts and actions. ग्रहों की स्थिति आपके अनुकूल है। Embrace the magic that surrounds you today!`;
  } else if (prompt.includes('birth chart') || prompt.includes('Birth Chart')) {
    return `आपकी जन्म कुंडली एक अद्भुत ब्रह्मांडीय नक्शा प्रकट करती है! Your birth chart reveals a fascinating cosmic blueprint! With your sun sign's natural leadership qualities, you possess an innate ability to inspire others and take charge of situations. Your moon sign adds emotional depth and intuitive wisdom to your personality, making you both practical and spiritually aware. Your rising sign influences how others perceive you - likely as someone who is both approachable and mysteriously intriguing. 

Key strengths include your natural charisma, strong intuition, and ability to balance logic with emotion. You may face challenges in learning to trust your instincts over overthinking situations. आपका जीवन पथ भौतिक महत्वाकांक्षाओं और आध्यात्मिक विकास के बीच सामंजस्य खोजने की दिशा में है। Your life path suggests a journey toward finding harmony between your material ambitions and spiritual growth. Relationships play a crucial role in your development, teaching you valuable lessons about compromise and unconditional love.`;
  } else if (prompt.includes('compatibility') || prompt.includes('Compatibility')) {
    return `यह जोड़ी एक गतिशील और रोमांचक रिश्ता बनाती है! This pairing creates a dynamic and exciting relationship! Your signs complement each other beautifully, with one bringing stability and grounding while the other adds adventure and spontaneity. Communication flows naturally between you, as you both value honesty and direct expression.

In romance, there's a magnetic attraction that goes beyond the physical - you connect on intellectual and spiritual levels. Your different approaches to life actually strengthen the relationship, as you learn from each other's perspectives. Potential challenges may arise from different paces in decision-making, but this can be resolved through patience and understanding.

मित्रता के लिए, आप उत्कृष्ट साथी बनते हैं। For friendship, you make excellent companions who can both have fun and support each other through difficult times. The key to success is embracing your differences while celebrating your shared values of loyalty and growth.`;
  } else {
    return `आपके प्रश्न के चारों ओर ब्रह्मांडीय ऊर्जा परिवर्तन और नई संभावनाओं का समय सुझाती है। The cosmic energies surrounding your question suggest a time of transformation and new possibilities. Trust in the universe's plan for you, and remember that every challenge is an opportunity for growth. The stars encourage you to follow your intuition and embrace the journey ahead with confidence and optimism. सितारे आपका साथ दे रहे हैं।`;
  }
};

// Generate horoscope
router.post('/horoscope', async (req, res) => {
  try {
    const { sign, date, type = 'daily' } = req.body;
    
    const prompt = `Generate a ${type} horoscope for ${sign} for ${date}. 
    Make it insightful, positive, and specific. Include advice for love, career, and wellness. 
    Keep it engaging and mystical but grounded. Length: 150-200 words.`;
    
    const horoscope = await getAIResponse(prompt);
    
    res.json({
      sign,
      date,
      type,
      horoscope,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate horoscope' });
  }
});

// Birth chart analysis
router.post('/birth-chart', async (req, res) => {
  try {
    const { birthDate, birthTime, birthPlace, name } = req.body;
    
    const prompt = `Provide a comprehensive birth chart analysis for someone born on ${birthDate} at ${birthTime} in ${birthPlace}. 
    Include sun, moon, and rising signs interpretation. Discuss personality traits, strengths, challenges, 
    and life path insights. Make it detailed and personalized. Length: 300-400 words.`;
    
    const analysis = await getAIResponse(prompt);
    
    res.json({
      name,
      birthDate,
      birthTime,
      birthPlace,
      analysis,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate birth chart analysis' });
  }
});

// Compatibility reading
router.post('/compatibility', async (req, res) => {
  try {
    const { person1, person2 } = req.body;
    
    const prompt = `Analyze the astrological compatibility between ${person1.sign} and ${person2.sign}. 
    Discuss their romantic compatibility, friendship potential, communication styles, and potential challenges. 
    Include advice for making the relationship work. Be balanced and insightful. Length: 250-300 words.`;
    
    const compatibility = await getAIResponse(prompt);
    
    res.json({
      person1: person1.sign,
      person2: person2.sign,
      compatibility,
      generated_at: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate compatibility reading' });
  }
});

module.exports = router;