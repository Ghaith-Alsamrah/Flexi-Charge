import { describe, it, expect } from 'vitest';

// These will be used once we sat up our local api for the information missing from
//the HTTP api
import express from 'express';
import request from 'supertest';
//*********************************
const app = express();

//This is the temporary route till they get the API running on the cloud
const URL = 'http://13.60.242.161:3000/';
/*
describe('Integration testing with HTTP API sprint 1', () => {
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
*/
describe('Integration testing with HTTP API sprint 2', () => {
  const test_health_check = 'health-check';
  const test_charging_sessions = 'charging-sessions';
  const test_session_with_id = 'charging-session/';
  const id = '';

  it('Testing the health-check route', async () => {
    const response = await fetch(`${URL}${test_health_check}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'Application.json',
      },
    });
    const data = await response.json()
    expect(response.status).toBe(200);
    expect(data.success).toBeDefined();
    expect(data.message).toBeDefined();
    expect(data.responseObject).toBeDefined();
    expect(data.statusCode).toBe(200);
  });

  it ('Testing the charging sessions', async () => {
    const response = await fetch(`${URL}${test_charging_sessions}`, {
      method: 'GET',
      headers: {
        'Content-Type': "Application.json"
      }, 
    })
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.message).toBe('ChargingSessions found'); 
    expect (Array.isArray(data.responseObject)).toBe(true);
    expect (data.responseObject.length).toBeGreaterThan(0);

    data.responseObject.forEach((item:any) => {
      expect(item.id).toBeDefined();
      expect(item.chargerId).toBeDefined();
      expect(item.startedAt).toBeDefined();
      expect(item.endedAt).toBeDefined(); 
    })

    

  })
});
