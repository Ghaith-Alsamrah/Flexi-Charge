import { setupServer } from 'msw/node';
import { http, HttpResponse } from 'msw';
import { vi } from 'vitest'; // <-- add hooks here

vi.mock('../../src/globalComponents/Authotication/AuthContext', () => {
  const setIsLoggedIn = vi.fn();
  return {
    useAuth: () => ({
      getLocalItem: (name: string) => localStorage.getItem(name),
      setLocalItem: (name: string, value: string) =>
        localStorage.setItem(name, value),
      setIsLoggedIn,
    }),
  };
});

const API = 'http://13.60.242.161:3000';

function getAuth(req: Request) {
  return req.headers.get('authorization');
}
function isBearerValid(req: Request) {
  return getAuth(req) === 'Bearer test-token';
}

export const lastRequests: Record<string, Request | null> = {
  updateUser: null,
  changePassword: null,
  startCharging: null,
  stopCharging: null,
  chargingStatus: null,
  history: null,
  getUser: null,
  deleteUser: null,
  login: null,
  register: null,
};

export const handlers = [
  // LOGIN
  http.post(`${API}/users/login`, async ({ request }) => {
    lastRequests.login = request;
    const body = (await request.json()) as { email: string; password: string };
    if (!body?.email || !body?.password) {
      return HttpResponse.json({ message: 'Bad Request' }, { status: 400 });
    }
    // Always succeed for tests, return a token
    return HttpResponse.json(
      {
        success: true,
        message: 'Logged in',
        responseObject: { token: 'test-token' },
        statusCode: 200,
      },
      { status: 200 },
    );
  }),

  // REGISTER
  http.post(`${API}/users/register`, async ({ request }) => {
    lastRequests.register = request;
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    if (!body?.email || !body?.password) {
      return HttpResponse.json({ message: 'Bad Request' }, { status: 400 });
    }
    // Return token to simulate auto-login after registration
    return HttpResponse.json(
      {
        success: true,
        message: 'Registered',
        responseObject: { token: 'test-token' },
        statusCode: 201,
      },
      { status: 201 },
    );
  }),

  // USERS/ME GET
  http.get(`${API}/users/me`, ({ request }) => {
    lastRequests.getUser = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(
      {
        success: true,
        message: 'User profile',
        responseObject: {
          firstname: 'Jane',
          surname: 'Doe',
          street: 'Main St 1',
          town: 'Jönköping',
          post_code: '55311',
          phone_number: '+4612345678',
          country: 'SE',
          email: 'jane@example.com',
        },
        statusCode: 200,
      },
      { status: 200 },
    );
  }),

  // USERS/ME PUT
  http.put(`${API}/users/me`, async ({ request }) => {
    // same endpoint used by update profile and change password
    lastRequests.updateUser = request;
    lastRequests.changePassword = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    // accept both shapes: { password } or user_info fields
    return HttpResponse.json(
      {
        success: true,
        message: 'Updated',
        responseObject: { ...body },
        statusCode: 200,
      },
      { status: 200 },
    );
  }),

  // USERS/ME DELETE
  http.delete(`${API}/users/me`, async ({ request }) => {
    lastRequests.deleteUser = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(
      {
        success: true,
        message: 'Deleted',
        responseObject: {},
        statusCode: 200,
      },
      { status: 200 },
    );
  }),

  // SESSIONS/START/:id
  http.post(`${API}/sessions/start/:id`, async ({ request, params }) => {
    lastRequests.startCharging = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    const { id } = params as { id: string };
    const body = await request.json();
    // Verify payment/card is passed if you want
    return HttpResponse.json(
      {
        success: true,
        message: 'Session started',
        responseObject: {
          sessionId: id,
          startedAt: new Date().toISOString(),
        },
        statusCode: 201,
      },
      { status: 201 },
    );
  }),

  // SESSIONS/STOP
  http.post(`${API}/sessions/stop`, async ({ request }) => {
    lastRequests.stopCharging = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(
      {
        success: true,
        message: 'Session stopped',
        responseObject: {},
        statusCode: 201,
      },
      { status: 201 },
    );
  }),

  // SESSIONS/USER/ACTIVE
  http.get(`${API}/sessions/user/active`, ({ request }) => {
    lastRequests.chargingStatus = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(
      {
        message: 'ok',
        responseObject: {
          id: 's1',
          chargerId: 'c1',
          station: { id: 'st1', name: 'Downtown' },
          startTime: '2025-10-09T14:30:00Z',
          kwhCharged: 15.5,
          chargingSpeedKw: 22,
          timeRemainingSec: 2000,
          batteryPercent: 65,
          status: 'RUNNING',
        },
        statusCode: 200,
      },
      { status: 200 },
    );
  }),

  //  LIST STATIONS GET
  http.get(`${API}/stations`, () => {
    return HttpResponse.json(
      {
        success: true,
        message: 'List of stations',
        responseObject: [
          {
            stationId: 'STN-001',
            name: 'Central Station',
            address: 'Main Street 1',
            coordinates: { lat: 57.78, lng: 14.16 },
            availableChargers: 3,
            totalChargers: 5,
            pricePerKwh: 2.5,
            chargers: [],
          },
          {
            stationId: 'STN-002',
            name: 'West Station',
            address: 'Second Avenue 10',
            coordinates: { lat: 57.79, lng: 14.17 },
            availableChargers: 1,
            totalChargers: 4,
            pricePerKwh: 2.2,
            chargers: [],
          },
          {
            stationId: 'STN-003',
            address: 'Old Town 5',
            availableChargers: 0
          },
        ],
        statusCode: 200,
      },
      { status: 200 }
    );
  }),


  // HISTORY/USER/CHARGES
  http.get(`${API}/history/user/charges`, ({ request }) => {
    lastRequests.history = request;
    if (!isBearerValid(request)) {
      return HttpResponse.json({ message: 'unauthorized' }, { status: 401 });
    }
    return HttpResponse.json(
      {
        success: true,
        message: 'History',
        responseObject: {
          items: [
            {
              location: 'Tidaholm gasstation',
              totalAmount: 145,
              currency: 'SEK',
              date: '2025-10-10T18:20:00Z',
              durationSec: 1800,
              kWh: 12.3,
              pricePerkWh: 5.2,
            },
          ],
          pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
        },
        statusCode: 200,
      },
      { status: 200 },
    );
  }),
];

export const server = setupServer(...handlers);
