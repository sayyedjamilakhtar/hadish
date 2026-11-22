import https from 'https';

const redirectUrl = "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQE57hJ1bUlmIE-2wLJFeMavejvzXT4Hj_ssmbbdUCjiYwHHZEyt8Cj8aKjtojJo7RkYFUJ-aOLwlZ11dktori2u7vxtn_wgyw3CewVXzOAf-Vj_7eFA2iBjQ7PMfgRPUf4TIO9eo1PYRTds8vDQLXs=";

https.get(redirectUrl, (res) => {
  console.log('Redirect location:', res.headers.location);
});
