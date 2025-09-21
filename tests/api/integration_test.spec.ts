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
  let charging_session_id: string = 'none';
  it('Testing start charging API call', async () => {
    const response = await fetch(`${URL}${test_start_session}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ chargerId: '5160-01' }),
    });

    const data = await response.json();

    expect(response.status).toBe(201);
    expect(data.id).toBeDefined();
    expect(data.chargerId).toBeDefined();
    expect(data.startedAt).toBeDefined();
    expect(data.energyKwh).toBeDefined();
    expect(data.pricePerKwh).toBeDefined();
    charging_session_id = data.id;
  });
  /*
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
  */

  it('testing stop charging', async () => {
    const response = await fetch(`${URL}sessions/${charging_session_id}/stop`, {
      method: 'POST',
      headers: { 'Content-Type': 'Application.json' },
      body: JSON.stringify({}),
    });
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.id).toBeDefined();
    expect(data.stoppedAt).toBeDefined();
    expect(data.status).toBeDefined();
    expect(data.energyKwh).toBeDefined();
    expect(data.amount).toBeDefined();
  });

  it('testing getting the status about the charging', async () => {
    const response = await fetch(
      `${URL}sessions/${charging_session_id}/status`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'Application.json' },
      },
    );

    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.id).toBeDefined();
    expect(data.chargerId).toBeDefined();
    expect(data).toBeDefined();
    expect(data.startedAt).toBeDefined();
    expect(data.stoppedAt).toBeDefined();
    expect(data.energyKwh).toBeDefined();
    expect(data.pricePerKwh).toBeDefined();
    expect(data.amount).toBeDefined();
  });
});
