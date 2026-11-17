import axios from 'axios';

const API_ENDPOINTS = [
  'http://localhost:3000/',
  'http://localhost:3000/api/v1/youtube',
];

async function fetchNotice(apiEndpoint: string) {
  try {
    const response = await axios.get(apiEndpoint);
    return response.data;
  } catch (error) {
    console.error(`Error on API "${apiEndpoint}": ${error as string}`);
    return undefined;
  }
}

export default async function fetchShutdownNotice() {
  for (const apiEndpoint of API_ENDPOINTS) {
    const result = await fetchNotice(apiEndpoint);
    if (result) {
      return result;
    }
  }

  return undefined;
}

fetchShutdownNotice().then((result) => {
  console.log(result ?? 'No response from the API.');
});
