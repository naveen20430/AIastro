import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Brain, Loader, CheckCircle, AlertCircle } from 'lucide-react';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #bbb;
  margin-bottom: 3rem;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const Section = styled.section`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  backdrop-filter: blur(10px);
`;

const SectionTitle = styled.h2`
  color: #ffffff;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const DropzoneContainer = styled.div`
  border: 2px dashed ${props => props.$isDragActive ? '#e74c3c' : 'rgba(255, 255, 255, 0.3)'};
  border-radius: 12px;
  padding: 3rem 2rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.$isDragActive ? 'rgba(231, 76, 60, 0.1)' : 'transparent'};
  
  &:hover {
    border-color: #e74c3c;
    background: rgba(231, 76, 60, 0.05);
  }
`;

const DropzoneContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const UploadIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #e74c3c, #f39c12);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
`;

const DropzoneText = styled.div`
  color: #ffffff;
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const DropzoneSubtext = styled.div`
  color: #bbb;
  font-size: 0.9rem;
`;

const FileList = styled.div`
  margin-top: 1rem;
`;

const FileItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  margin-bottom: 0.5rem;
`;

const FileIcon = styled.div`
  color: #e74c3c;
`;

const FileInfo = styled.div`
  flex: 1;
`;

const FileName = styled.div`
  color: #ffffff;
  font-weight: 500;
`;

const FileSize = styled.div`
  color: #bbb;
  font-size: 0.9rem;
`;

const FileStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${props => props.$success ? '#27ae60' : '#e74c3c'};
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
  margin-top: 1rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(231, 76, 60, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const InfoBox = styled.div`
  background: rgba(52, 152, 219, 0.1);
  border: 1px solid rgba(52, 152, 219, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  color: #3498db;
`;

const FineTune = () => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [fineTuning, setFineTuning] = useState(false);
  
  const onDrop = useCallback(async (acceptedFiles) => {
    setUploading(true);
    
    for (const file of acceptedFiles) {
      try {
        const formData = new FormData();
        formData.append('document', file);
        
        const response = await axios.post('/api/upload/document', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        setUploadedFiles(prev => [...prev, {
          name: file.name,
          size: file.size,
          status: 'success',
          preview: response.data.preview
        }]);
        
        toast.success(`${file.name} uploaded successfully!`);
      } catch (error) {
        console.error('Upload error:', error);
        setUploadedFiles(prev => [...prev, {
          name: file.name,
          size: file.size,
          status: 'error'
        }]);
        toast.error(`Failed to upload ${file.name}`);
      }
    }
    
    setUploading(false);
  }, []);
  
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt']
    },
    multiple: true
  });
  
  const handleFineTune = async () => {
    if (uploadedFiles.length === 0) {
      toast.error('Please upload at least one document first');
      return;
    }
    
    setFineTuning(true);
    
    try {
      const response = await axios.post('/api/upload/fine-tune', {
        modelType: 'openai',
        trainingFiles: uploadedFiles.map(f => f.name)
      });
      
      toast.success('Fine-tuning job started! This may take 30-60 minutes.');
      console.log('Fine-tuning response:', response.data);
    } catch (error) {
      console.error('Fine-tuning error:', error);
      toast.error('Failed to start fine-tuning job');
    } finally {
      setFineTuning(false);
    }
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  return (
    <Container>
      <Title>Fine-Tune AI Model</Title>
      <Subtitle>
        Upload your own astrology documents, books, or texts to customize the AI with your preferred style and knowledge.
      </Subtitle>
      
      <Section>
        <SectionTitle>
          <Upload size={20} />
          Upload Training Documents
        </SectionTitle>
        
        <InfoBox>
          <strong>Supported formats:</strong> PDF files and plain text files (.txt)<br />
          <strong>Recommended:</strong> Astrology books, horoscope collections, birth chart interpretations, or any astrological texts.
        </InfoBox>
        
        <div {...getRootProps()}>
          <input {...getInputProps()} />
          <DropzoneContainer $isDragActive={isDragActive}>
            <DropzoneContent>
              <UploadIcon>
                {uploading ? <Loader className="animate-spin" size={24} /> : <Upload size={24} />}
              </UploadIcon>
              <DropzoneText>
                {isDragActive ? 'Drop the files here...' : 'Drag & drop files here, or click to select'}
              </DropzoneText>
              <DropzoneSubtext>
                PDF and TXT files up to 10MB each
              </DropzoneSubtext>
            </DropzoneContent>
          </DropzoneContainer>
        </div>
        
        {uploadedFiles.length > 0 && (
          <FileList>
            {uploadedFiles.map((file, index) => (
              <FileItem key={index}>
                <FileIcon>
                  <FileText size={20} />
                </FileIcon>
                <FileInfo>
                  <FileName>{file.name}</FileName>
                  <FileSize>{formatFileSize(file.size)}</FileSize>
                </FileInfo>
                <FileStatus $success={file.status === 'success'}>
                  {file.status === 'success' ? (
                    <>
                      <CheckCircle size={16} />
                      Processed
                    </>
                  ) : (
                    <>
                      <AlertCircle size={16} />
                      Failed
                    </>
                  )}
                </FileStatus>
              </FileItem>
            ))}
          </FileList>
        )}
      </Section>
      
      <Section>
        <SectionTitle>
          <Brain size={20} />
          Start Fine-Tuning
        </SectionTitle>
        
        <InfoBox>
          Fine-tuning will create a custom AI model trained on your uploaded documents. 
          This process typically takes 30-60 minutes and will improve the AI's responses 
          to match your preferred astrological style and knowledge base.
        </InfoBox>
        
        <Button onClick={handleFineTune} disabled={fineTuning || uploadedFiles.length === 0}>
          {fineTuning ? (
            <>
              <Loader className="animate-spin" size={20} />
              Starting Fine-Tuning...
            </>
          ) : (
            <>
              <Brain size={20} />
              Start Fine-Tuning Process
            </>
          )}
        </Button>
      </Section>
    </Container>
  );
};

export default FineTune;