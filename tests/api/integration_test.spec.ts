import { describe, it, expect } from 'vitest';

// These will be used once we sat up our local api for the information missing from
//the HTTP api
import express from 'express';
import request from 'supertest';
//*********************************
const app = express();

//This is the temporary route till they get the API running on the cloud
const URL = 'http://13.60.242.161:3000/';

describe('Integration testing with HTTP API', () => {
  const test_start_session = 'sessions/start';
  it('Testing start charging API call', async () => {
    const response = await fetch(`${URL}${test_start_session}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ chargerId: '5160-01' }),
    });

    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty('id', 'b3c7a4d6-1234-4f1b-9a8b-24e1fa7c83a1');
    expect(data).toHaveProperty('chargerId', '5160-01');
    expect(data).toHaveProperty('startedAt', '2025-06-15T12:04:00Z');
    expect(data).toHaveProperty('energyKwh', 5.72);
    expect(data).toHaveProperty('pricePerKwh', 3);
  });

  const error_cases = [
    {
      body: {},
      error_code: 400,
      expected_result_type: 'message',
      reason: 'Should fail for no charging id sent',
    },
    //To be filled with the rest of the failed cases, as they are not yet sat up by the HTTP API
  ];
  it.each(error_cases)(
    (testcase) => testcase.reason,
    async ({ body, error_code, expected_result_type }) => {
      const response = await fetch(`${URL}${test_start_session}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      expect(response.status).toBe(error_code);
      expect(data).toHaveProperty(expected_result_type);
    },
  );

  it('testing stop charging', async () => {
    const response = await fetch(
      `${URL}session/b3c7a4d6-1234-4f1b-9a8b-24e1fa7c83a1/stop`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'Application.json' },
        body: JSON.stringify({}),
      },
    );
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data).toHaveProperty('id', 'b3c7a4d6-1234-4f1b-9a8b-24e1fa7c83a1');
    expect(data).toHaveProperty('stoppedAt', '2025-06-15T13:06:00Z');
    expect(data).toHaveProperty('status', 'STOPPED');
    expect(data).toHaveProperty('energyKwh', 5.72);
    expect(data).toHaveProperty('amount', 18.73);
  });

  it('testing getting the status about the charging', async () => {
    const response = await fetch(
      `${URL}/b3c7a4d6-1234-4f1b-9a8b-24e1fa7c83a1/status`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'Application.json' },
      },
    );

    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data).toHaveProperty('id', 'b3c7a4d6-1234-4f1b-9a8b-24e1fa7c83a1');
    expect(data).toHaveProperty('chargerId', '5160-01');
    expect(data).toHaveProperty('status', 'RUNNING');
    expect(data).toHaveProperty('startedAt', '2025-06-15T12:04:00Z');
    expect(data).toHaveProperty('stoppedAt', null);
    expect(data).toHaveProperty('energyKwh', 5.72);
    expect(data).toHaveProperty('pricePerKwh', 3);
    expect(data).toHaveProperty('amount', null);
  });
});
