import http from 'node:http';
import { URL } from 'node:url';
import { services } from './data/services.js';

const port = process.env.PORT || 4000;
const applications = [];

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  response.end(JSON.stringify(payload));
}

function getServiceSummary(service) {
  return {
    id: service.id,
    title: service.title,
    category: service.category,
    agency: service.agency,
    fee: service.fee,
    turnaround: service.turnaround,
    availability: service.availability,
    description: service.description,
  };
}

function parseBody(request) {
  return new Promise((resolve, reject) => {
    let rawBody = '';

    request.on('data', (chunk) => {
      rawBody += chunk;
    });

    request.on('end', () => {
      if (!rawBody) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(rawBody));
      } catch (error) {
        reject(error);
      }
    });

    request.on('error', reject);
  });
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);
  const { pathname } = url;

  if (request.method === 'OPTIONS') {
    sendJson(response, 204, {});
    return;
  }

  if (request.method === 'GET' && pathname === '/api/health') {
    sendJson(response, 200, { status: 'ok' });
    return;
  }

  if (request.method === 'GET' && pathname === '/api/services') {
    const category = url.searchParams.get('category');
    const search = url.searchParams.get('search')?.trim().toLowerCase();

    const filteredServices = services.filter((service) => {
      const matchesCategory = !category || category === 'All' || service.category === category;
      const matchesSearch =
        !search ||
        service.title.toLowerCase().includes(search) ||
        service.description.toLowerCase().includes(search) ||
        service.agency.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });

    sendJson(response, 200, {
      services: filteredServices.map(getServiceSummary),
      categories: ['All', ...new Set(services.map((service) => service.category))],
    });
    return;
  }

  if (request.method === 'GET' && pathname.startsWith('/api/services/')) {
    const serviceId = pathname.replace('/api/services/', '');
    const service = services.find((item) => item.id === serviceId);

    if (!service) {
      sendJson(response, 404, { message: 'Service not found' });
      return;
    }

    sendJson(response, 200, { service });
    return;
  }

  if (request.method === 'POST' && pathname === '/api/applications') {
    try {
      const body = await parseBody(request);
      const service = services.find((item) => item.id === body.serviceId);

      if (!service) {
        sendJson(response, 404, { message: 'Selected service does not exist.' });
        return;
      }

      if (!body.fullName || !body.nationalId || !body.phone) {
        sendJson(response, 400, { message: 'Full name, national ID, and phone are required.' });
        return;
      }

      const record = {
        id: `APP-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        serviceId: service.id,
        serviceTitle: service.title,
        fullName: body.fullName,
        nationalId: body.nationalId,
        phone: body.phone,
        district: body.district || '',
        notes: body.notes || '',
      };

      applications.push(record);

      sendJson(response, 201, {
        message: 'Application submitted successfully.',
        application: record,
      });
    } catch {
      sendJson(response, 400, { message: 'Invalid JSON payload.' });
    }
    return;
  }

  sendJson(response, 404, { message: 'Endpoint not found' });
});

server.listen(port, () => {
  console.log(`Irembo backend running on http://localhost:${port}`);
});
