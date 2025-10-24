// tests/spike-test.js
import http from 'k6/http';
import { sleep, check } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 2000 }, // ramp up
    { duration: '2m', target: 2000 }, // stable
    { duration: '30s', target: 0 }, // ramp-down to 0 users
  ],
};

export default () => {
  const res = http.get('http://localhost:3000/getUsers');
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
};