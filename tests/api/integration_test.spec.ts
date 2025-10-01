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
  
  let charging_session_id: string  = "11";
  let wrong_session_id: string = "1";
  let test_start_session = `charger-status/start/${charging_session_id}`;
  it('Testing start charging API call', async () => {
    const response = await fetch(`${URL}${test_start_session}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({  }),
    });

    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(typeof data.message).toBe('string');
    expect(data.responseObject.id).toBeDefined();
    expect(data.responseObject.station_id).toBeDefined();
    expect(data.responseObject.code).toBeDefined();
    expect(data.responseObject.status).toBeDefined();
    expect(data.statusCode).toBe(200);
  });

    it('Testing start charging API call with error response', async () => {
      test_start_session = `charger-status/start/${wrong_session_id}`; 
    const response = await fetch(`${URL}${test_start_session}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({  }),
    });

    const data = await response.json();

    expect(response.status).toBe(404);
    expect(typeof data.message).toBe('string');
    expect(typeof data.responseObject).toBe('string');
    expect(data.statusCode).toBe(404);
  });

  it('testing stop charging', async () => {
    const test_stoping_session = `charger-status/stop/${charging_session_id}`;
    const response = await fetch(`${URL}${test_stoping_session}`, {
      method: 'POST',
      headers: { 'Content-Type': 'Application.json' },
      body: JSON.stringify({}),
    });
    const data = await response.json();
    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(typeof data.message).toBe('string');
    expect(data.responseObject).toBeDefined(); //This response object is weird have to double check this ;-; 
    expect(data.statusCode).toBe(200);
  });

  it('testing stop charging with error resposnse', async () => {
    const test_stoping_session = `charger-status/stop/${wrong_session_id}`;
    const response = await fetch(`${URL}${test_stoping_session}`, {
      method: 'POST',
      headers: { 'Content-Type': 'Application.json' },
      body: JSON.stringify({}),
    });
    const data = await response.json();
    expect(response.status).toBe(404);
    expect(data.success).toBe(true);
    expect(typeof data.message).toBe('string');
    expect(data.responseObject).toBeDefined();
    expect(data.statusCode).toBe(404);
  });

  it('testing getting the status about the charging', async () => {
    const test_getting_charging_status = `charger-status/${charging_session_id}`
    const response = await fetch(
      `${URL}${test_getting_charging_status}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'Application.json' },
      },
    );
    expect (response.status).toBe(200);

    const data = await response.json();
    expect(data.success).toBe(true);
    expect(typeof data.message).toBe('string');
    expect(data.responseObject).toBeDefined(); 
    expect(data.responseObject.charger_id).toBeDefined();
    expect(data.responseObject.station_id).toBeDefined(); 
    expect(data.responseObject.charger_code).toBeDefined(); 
    expect(data.responseObject.status).toBeDefined(); 
    expect(data.statusCode).toBe(200);
  });

  it('testing getting the status about the charging with error', async () => {
    const test_getting_charging_status = `charger-status/${wrong_session_id}`
    const response = await fetch(
      `${URL}${test_getting_charging_status}`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'Application.json' },
      },
    );

    const data = await response.json();
    expect (response.status).toBe(404);
    expect(data.success).toBe(false);
    expect(typeof data.message).toBe('string');
    expect(typeof data.responseObject).toBe('string'); 
    expect(data.status).toBe(404);
  });
});
*/ 
/*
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
*/
