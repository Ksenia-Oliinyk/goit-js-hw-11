import axios from 'axios';

const baseUrl = 'https://pixabay.com/api/';
const apiKey = '59399379-f7a1a4bf30382e8b478075e1f';

export function getImagesByQuery(query) {
  return axios
    .get(baseUrl, {
      params: {
        key: apiKey,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    })
    .then(res => {
      console.log(res.data);
    });
}
