import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Heart, Users, Sparkles, Loader } from 'lucide-react';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Form = styled.form`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
`;

const PersonSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PersonCard = styled.div`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
`;

const PersonTitle = styled.h3`
  color: #ffffff;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #ffffff;
  font-weight: 500;
`;

const Select = styled.select`
  width: 100%;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #e74c3c;
  }
  
  option {
    background: #1a1a2e;
    color: #ffffff;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ResultCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  backdrop-filter: blur(10px);
`;

const ResultHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const SignPair = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

const SignIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.2rem;
`;

const HeartIcon = styled.div`
  color: #e74c3c;
  animation: pulse 2s infinite;
  
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
  }
`;

const ResultTitle = styled.h2`
  color: #ffffff;
  font-size: 1.8rem;
`;

const CompatibilityText = styled.div`
  color: #ffffff;
  line-height: 1.8;
  font-size: 1.1rem;
  white-space: pre-line;
`;

const Compatibility = () => {
  const [formData, setFormData] = useState({
    person1: { sign: '' },
    person2: { sign: '' }
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.person1.sign || !formData.person2.sign) {
      toast.error('Please select both zodiac signs');
      return;
    }
    
    if (formData.person1.sign === formData.person2.sign) {
      toast.error('Please select different zodiac signs for comparison');
      return;
    }
    
    setLoading(true);
    
    try {
      const response = await axios.post('/api/ai/compatibility', formData);
      setResult(response.data);
      toast.success('Your compatibility reading is ready!');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to generate compatibility reading. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleChange = (person, field, value) => {
    setFormData({
      ...formData,
      [person]: {
        ...formData[person],
        [field]: value
      }
    });
  };
  
  return (
    <Container>
      <Title>Compatibility Reading</Title>
      
      <Form onSubmit={handleSubmit}>
        <PersonSection>
          <PersonCard>
            <PersonTitle>
              <Users size={20} />
              Person 1
            </PersonTitle>
            <FormGroup>
              <Label>Zodiac Sign</Label>
              <Select
                value={formData.person1.sign}
                onChange={(e) => handleChange('person1', 'sign', e.target.value)}
                required
              >
                <option value="">Select sign</option>
                {zodiacSigns.map(sign => (
                  <option key={sign} value={sign}>{sign}</option>
                ))}
              </Select>
            </FormGroup>
          </PersonCard>
          
          <PersonCard>
            <PersonTitle>
              <Users size={20} />
              Person 2
            </PersonTitle>
            <FormGroup>
              <Label>Zodiac Sign</Label>
              <Select
                value={formData.person2.sign}
                onChange={(e) => handleChange('person2', 'sign', e.target.value)}
                required
              >
                <option value="">Select sign</option>
                {zodiacSigns.map(sign => (
                  <option key={sign} value={sign}>{sign}</option>
                ))}
              </Select>
            </FormGroup>
          </PersonCard>
        </PersonSection>
        
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader className="animate-spin" size={20} />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Check Compatibility
            </>
          )}
        </Button>
      </Form>
      
      {result && (
        <ResultCard
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ResultHeader>
            <SignPair>
              <SignIcon>{result.person1.charAt(0)}</SignIcon>
              <HeartIcon>
                <Heart size={24} fill="currentColor" />
              </HeartIcon>
              <SignIcon>{result.person2.charAt(0)}</SignIcon>
            </SignPair>
            <ResultTitle>{result.person1} & {result.person2} Compatibility</ResultTitle>
          </ResultHeader>
          
          <CompatibilityText>{result.compatibility}</CompatibilityText>
        </ResultCard>
      )}
    </Container>
  );
};

export default Compatibility;