import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import DatePicker from 'react-datepicker';
import { User, MapPin, Clock, Sparkles, Loader } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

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

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #ffffff;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Input = styled.input`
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
  
  &::placeholder {
    color: #bbb;
  }
`;

const DatePickerWrapper = styled.div`
  .react-datepicker-wrapper {
    width: 100%;
  }
  
  .react-datepicker__input-container input {
    width: 100%;
    padding: 0.75rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 8px;
    color: #ffffff;
    font-size: 1rem;
  }
  
  .react-datepicker {
    background: #1a1a2e;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .react-datepicker__header {
    background: #16213e;
    border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  }
  
  .react-datepicker__current-month,
  .react-datepicker__day-name {
    color: #ffffff;
  }
  
  .react-datepicker__day {
    color: #ffffff;
    
    &:hover {
      background: #e74c3c;
    }
  }
  
  .react-datepicker__day--selected {
    background: #e74c3c;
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

const ResultTitle = styled.h2`
  color: #ffffff;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
`;

const ResultMeta = styled.div`
  color: #bbb;
  font-size: 0.9rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const AnalysisText = styled.div`
  color: #ffffff;
  line-height: 1.8;
  font-size: 1.1rem;
  white-space: pre-line;
`;

const BirthChart = () => {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: new Date(),
    birthTime: '',
    birthPlace: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.birthTime || !formData.birthPlace) {
      toast.error('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    
    try {
      const submitData = {
        ...formData,
        birthDate: formData.birthDate.toISOString().split('T')[0]
      };
      
      const response = await axios.post('/api/ai/birth-chart', submitData);
      setResult(response.data);
      toast.success('Your birth chart analysis is ready!');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to generate birth chart analysis. Please try again.');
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
  
  const handleDateChange = (date) => {
    setFormData({
      ...formData,
      birthDate: date
    });
  };
  
  return (
    <Container>
      <Title>Birth Chart Analysis</Title>
      
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>
            <User size={16} />
            Full Name
          </Label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </FormGroup>
        
        <FormRow>
          <FormGroup>
            <Label>
              <Clock size={16} />
              Birth Date
            </Label>
            <DatePickerWrapper>
              <DatePicker
                selected={formData.birthDate}
                onChange={handleDateChange}
                dateFormat="MMMM d, yyyy"
                showYearDropdown
                yearDropdownItemNumber={100}
                scrollableYearDropdown
                maxDate={new Date()}
                required
              />
            </DatePickerWrapper>
          </FormGroup>
          
          <FormGroup>
            <Label>
              <Clock size={16} />
              Birth Time
            </Label>
            <Input
              type="time"
              name="birthTime"
              value={formData.birthTime}
              onChange={handleChange}
              required
            />
          </FormGroup>
        </FormRow>
        
        <FormGroup>
          <Label>
            <MapPin size={16} />
            Birth Place
          </Label>
          <Input
            type="text"
            name="birthPlace"
            value={formData.birthPlace}
            onChange={handleChange}
            placeholder="City, State/Province, Country"
            required
          />
        </FormGroup>
        
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader className="animate-spin" size={20} />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Generate Birth Chart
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
            <ResultTitle>Birth Chart Analysis for {result.name}</ResultTitle>
            <ResultMeta>
              <span>Born: {new Date(result.birthDate).toLocaleDateString()}</span>
              <span>Time: {result.birthTime}</span>
              <span>Place: {result.birthPlace}</span>
            </ResultMeta>
          </ResultHeader>
          
          <AnalysisText>{result.analysis}</AnalysisText>
        </ResultCard>
      )}
    </Container>
  );
};

export default BirthChart;