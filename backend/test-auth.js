import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

async function testAuth() {
  try {
    console.log('1. Testing login...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: 'michael.chen@email.com',
      password: 'password123'
    });
    
    console.log('Login successful:', {
      accessToken: loginResponse.data.accessToken.substring(0, 30) + '...',
      user: loginResponse.data.user
    });
    
    const accessToken = loginResponse.data.accessToken;
    
    console.log('\n2. Testing worksheet generation...');
    try {
      const worksheetResponse = await axios.post(
        `${API_URL}/generate/worksheet`,
        {
          worksheetType: 'word-family',
          baseWord: 'cat',
          fontStyle: 'Dotted Trace'
        },
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
          },
          responseType: 'arraybuffer'
        }
      );
      
      console.log('Worksheet generated successfully!');
      console.log('Response headers:', worksheetResponse.headers);
    } catch (worksheetError) {
      console.error('Worksheet generation failed:', {
        status: worksheetError.response?.status,
        statusText: worksheetError.response?.statusText,
        data: worksheetError.response?.data ? 
          new TextDecoder().decode(worksheetError.response.data) : 
          'No data'
      });
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testAuth(); 