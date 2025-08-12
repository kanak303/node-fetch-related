// // Import node-fetch
// import fetch from 'node-fetch';
// // Make an HTTP GET request
// const response = await fetch('https://jsonplaceholder.typicode.com/posts/');

// // Parse JSON response
// const data = await response.json();

// console.log(data);

import fetchJson from "./common.js"

const url = 'https://jsonplaceholder.typicode.com/posts/'

const url1='https://dog.ceo/api/breeds/image/random'

const url3='https://api.adviceslip.com/advice'

const result =  await fetchJson(url)
console.log(result)

const result1 =  await fetchJson(url1)
console.log(result1)

const result3 =  await fetchJson(url3)
console.log(result3)