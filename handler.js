import { config } from 'dotenv';

// Cargar las variables de entorno
config();

import axios from 'axios'
export async function sendData(event) {

  const apiKey = event.headers['x-api-key'];
  const validApiKey = process.env.API_KEY;

  if (!apiKey) {
    return {
      statusCode: 401,
      body: JSON.stringify({ message: 'Unauthorized: API Key is missing' }),
    };
  }

  if (!JSON.parse(event.body)) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Bad Request: Body is missing' }),
    };
  }
  const { numero, nombreRecibe, nombreEnvia, nombreEvento } = JSON.parse(event.body)
  const options = {
    "chat": {
      "channelId": "primetix-whatsapp-50237664860",
      "contactId": `${numero}`
    },
    "intentIdOrName": "transferencias_ticket",
    "variables": {
      "nombreRecibe": `${nombreRecibe}`,
      "nombreEnvia": `${nombreEnvia}`,
      "nombreEvento": `${nombreEvento}`
    },
    "tags": {
      "tagName": true,
      "anotherTag": false
    },
    "webhookPayload": "string"
  }

  if (!numero) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Bad Request: "numero" field is required' }),
    };
  }

  if (!nombreEnvia) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Bad Request: "nombreEnvia" field is required' }),
    };
  }
  if (!nombreRecibe) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Bad Request: "nombreRecibe" field is required' }),
    };
  }
  if (!nombreEvento) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Bad Request: "nombreEvento" field is required' }),
    };
  }

  if (apiKey !== validApiKey) {
    return {
      statusCode: 401,
      body: JSON.stringify({ message: 'Unauthorized' }),
    };
  }

  const headers = {
    "access-token": `${process.env.ACCESS_TOKEN}`
  }
  try {
    const response = await axios.post(`${process.env.BOTMAKER_URL}`,
      options, { headers })
    return {
      statusCode: 200,
      body: JSON.stringify({
        message: 'Request successful',
        data: { requestId: response.data.requestId },
      }),
    };
  } catch (e) {
    console.error(e);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Error Sending Message',
        error: e.message,
      }),
    };
  }

}
