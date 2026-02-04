import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Calendar, Sparkles, Loader } from 'lucide-react';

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

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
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
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const SignIcon = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
`;

const ResultTitle = styled.h2`
  color: #ffffff;
  font-size: 1.5rem;
`;

const ResultMeta = styled.p`
  color: #bbb;
  font-size: 0.9rem;
`;

const HoroscopeText = styled.p`
  color: #ffffff;
  line-height: 1.8;
  font-size: 1.1rem;
`;

const Horoscope = () => {
  const [formData, setFormData] = useState({
    sign: '',
    type: 'daily',
    date: new Date().toISOString().split('T')[0]
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const zodiacSigns = [
    'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
    'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
  ];
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.sign) {
      toast.error('Please select your zodiac sign');
      return;
    }
    
    setLoading(true);
    
    try {
      const response = await axios.post('/api/ai/horoscope', formData);
      setResult(response.data);
      toast.success('Your horoscope is ready!');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to generate horoscope. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  return (
    <Container>
      <Title>Daily Horoscope</Title>
      
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Your Zodiac Sign</Label>
          <Select
            name="sign"
            value={formData.sign}
            onChange={handleChange}
            required
          >
            <option value="">Select your sign</option>
            {zodiacSigns.map(sign => (
              <option key={sign} value={sign}>{sign}</option>
            ))}
          </Select>
        </FormGroup>
        
        <FormGroup>
          <Label>Horoscope Type</Label>
          <Select
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </Select>
        </FormGroup>
        
        <FormGroup>
          <Label>Date</Label>
          <Select
            name="date"
            value={formData.date}
            onChange={handleChange}
            style={{ appearance: 'none' }}
          >
            <option value={new Date().toISOString().split('T')[0]}>Today</option>
            <option value={new Date(Date.now() + 86400000).toISOString().split('T')[0]}>Tomorrow</option>
          </Select>
        </FormGroup>
        
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader className="animate-spin" size={20} />
              Generating...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Get My Horoscope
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
            <SignIcon>
              {result.sign.charAt(0)}
            </SignIcon>
            <div>
              <ResultTitle>{result.sign} {result.type.charAt(0).toUpperCase() + result.type.slice(1)} Horoscope</ResultTitle>
              <ResultMeta>
                <Calendar size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                {new Date(result.date).toLocaleDateString()}
              </ResultMeta>
            </div>
          </ResultHeader>
          
          <HoroscopeText>{result.horoscope}</HoroscopeText>
        </ResultCard>
      )}
    </Container>
  );
};

export default Horoscope;