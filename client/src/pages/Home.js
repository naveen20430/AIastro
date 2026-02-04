import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Stars, Sparkles, Heart, Brain } from 'lucide-react';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Hero = styled.section`
  text-align: center;
  padding: 4rem 0;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #e74c3c, #f39c12, #e74c3c);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  
  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.25rem;
  color: #bbb;
  margin-bottom: 3rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
`;

const FeatureCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    border-color: rgba(231, 76, 60, 0.3);
    box-shadow: 0 10px 30px rgba(231, 76, 60, 0.1);
  }
`;

const FeatureIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  color: white;
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffffff;
`;

const FeatureDescription = styled.p`
  color: #bbb;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const FeatureLink = styled(Link)`
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
  }
`;

const CTASection = styled.section`
  text-align: center;
  padding: 4rem 0;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 16px;
  margin: 4rem 0;
`;

const CTATitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #ffffff;
`;

const CTADescription = styled.p`
  font-size: 1.1rem;
  color: #bbb;
  margin-bottom: 2rem;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const Home = () => {
  const features = [
    {
      icon: <Stars size={24} />,
      title: 'AI Horoscopes',
      description: 'Get personalized daily, weekly, and monthly horoscopes powered by advanced AI models.',
      link: '/horoscope'
    },
    {
      icon: <Sparkles size={24} />,
      title: 'Birth Chart Analysis',
      description: 'Discover your cosmic blueprint with detailed birth chart interpretations.',
      link: '/birth-chart'
    },
    {
      icon: <Heart size={24} />,
      title: 'Compatibility Readings',
      description: 'Explore relationship compatibility between different zodiac signs.',
      link: '/compatibility'
    },
    {
      icon: <Brain size={24} />,
      title: 'Fine-Tune AI',
      description: 'Upload your own astrology documents to customize the AI with your preferred style.',
      link: '/fine-tune'
    }
  ];
  
  return (
    <Container>
      <Hero>
        <Title
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Your Personal Cosmic Guide
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Discover the mysteries of the universe with AI-powered astrology. 
          Get personalized insights, birth chart analysis, and cosmic guidance.
        </Subtitle>
      </Hero>
      
      <FeaturesGrid>
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <FeatureIcon>
              {feature.icon}
            </FeatureIcon>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
            <FeatureLink to={feature.link}>
              Explore Now
            </FeatureLink>
          </FeatureCard>
        ))}
      </FeaturesGrid>
      
      <CTASection>
        <CTATitle>Ready to Explore Your Destiny?</CTATitle>
        <CTADescription>
          Start your cosmic journey today with personalized AI-powered astrology readings.
        </CTADescription>
        <FeatureLink to="/horoscope">
          Get Your Horoscope
        </FeatureLink>
      </CTASection>
    </Container>
  );
};

export default Home;