
const request = require('supertest');
const mongoose = require('mongoose');

const app = require('../app');
const Application = require('../models/Application');

const validApplication = {
  companyName: 'Acme Corporation',
  position: 'Software Engineer Intern',
  description: 'Backend development internship',
  applicationDate: '2024-01-15',
  jobLink: 'https://example.com/jobs/123',
  status: 'Applied',
  interviewDate: '2024-01-20',
  notes: 'Prepare for the technical interview',
};

const createApplication = async (overrides = {}) => {
  return Application.create({
    ...validApplication,
    ...overrides,
  });
};

describe('Application model', () => {
  test('creates a valid application with the default status', async () => {
    const application = await Application.create({
      companyName: '  Acme Corporation  ',
      position: '  Backend Intern  ',
      applicationDate: '2024-01-15',
    });

    expect(application.companyName).toBe('Acme Corporation');
    expect(application.position).toBe('Backend Intern');
    expect(application.status).toBe('Applied');
  });

  test('rejects missing required fields', async () => {
    await expect(
      Application.create({
        applicationDate: '2024-01-15',
      })
    ).rejects.toMatchObject({
      name: 'ValidationError',
    });
  });

  test('rejects unsupported status values', async () => {
    await expect(
      Application.create({
        ...validApplication,
        status: 'Pending',
      })
    ).rejects.toMatchObject({
      name: 'ValidationError',
    });
  });
});

describe('GET /api/applications', () => {
  test('returns an empty list', async () => {
    const response = await request(app)
      .get('/api/applications')
      .expect(200);

    expect(response.body).toEqual({
      success: true,
      count: 0,
      data: [],
    });
  });

  test('returns applications newest first', async () => {
    await createApplication({
      companyName: 'Older Company',
      applicationDate: '2024-01-10',
    });

    await createApplication({
      companyName: 'Newer Company',
      applicationDate: '2024-01-20',
    });

    const response = await request(app)
      .get('/api/applications')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(2);
    expect(response.body.data[0].companyName).toBe('Newer Company');
  });

  test('returns one application by ID', async () => {
    const application = await createApplication();

    const response = await request(app)
      .get(`/api/applications/${application._id}`)
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data._id).toBe(application._id.toString());
  });

  test('returns 404 for an unknown valid ObjectId', async () => {
    const unknownId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .get(`/api/applications/${unknownId}`)
      .expect(404);

    expect(response.body).toEqual({
      success: false,
      message: 'Application not found.',
    });
  });

  test('returns 400 for a malformed ObjectId', async () => {
    const response = await request(app)
      .get('/api/applications/not-an-object-id')
      .expect(400);

    expect(response.body).toEqual({
      success: false,
      message: 'Invalid application ID.',
    });
  });
});

describe('POST /api/applications', () => {
  test('creates an application and defaults status to Applied', async () => {
    const { status, ...payload } = validApplication;

    const response = await request(app)
      .post('/api/applications')
      .send(payload)
      .expect(201);

    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe(
      'Application created successfully.'
    );
    expect(response.body.data.status).toBe('Applied');
  });

  test('trims company and position fields', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        companyName: '  Trimmed Company  ',
        position: '  Trimmed Position  ',
      })
      .expect(201);

    expect(response.body.data.companyName).toBe('Trimmed Company');
    expect(response.body.data.position).toBe('Trimmed Position');
  });

  test('ignores unknown fields', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        ownerPassword: 'not-allowed',
        admin: true,
      })
      .expect(201);

    expect(response.body.data.ownerPassword).toBeUndefined();
    expect(response.body.data.admin).toBeUndefined();
  });

  test('converts an empty interview date to undefined', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        interviewDate: '',
      })
      .expect(201);

    expect(response.body.data.interviewDate).toBeUndefined();
  });

  test.each([
    [
      'missing company name',
      { companyName: '' },
      'Company name is required.',
    ],
    [
      'missing position',
      { position: '   ' },
      'Position is required.',
    ],
    [
      'missing application date',
      { applicationDate: '' },
      'Application date is required.',
    ],
    [
      'invalid status',
      { status: 'Pending' },
      'Please provide a valid application status.',
    ],
  ])('rejects %s', async (_name, overrides, message) => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        ...overrides,
      })
      .expect(400);

    expect(response.body).toEqual({
      success: false,
      message,
    });
  });

  test('rejects a future application date', async () => {
    const futureDate = new Date(
      Date.now() + 24 * 60 * 60 * 1000
    ).toISOString();

    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        applicationDate: futureDate,
      })
      .expect(400);

    expect(response.body.message).toBe(
      'Application date cannot be in the future.'
    );
  });

  test('rejects an invalid interview date', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        interviewDate: 'not-a-date',
      })
      .expect(400);

    expect(response.body.message).toBe(
      'Please provide a valid interview date.'
    );
  });

  test('rejects an interview before the application date', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        applicationDate: '2024-02-20',
        interviewDate: '2024-02-10',
      })
      .expect(400);

    expect(response.body.message).toBe(
      'Interview date cannot be before application date.'
    );
  });

  test.each([
    'ftp://example.com/job',
    'https://localhost/job',
    'not-a-url',
  ])('rejects invalid job URL %s', async (jobLink) => {
    const response = await request(app)
      .post('/api/applications')
      .send({
        ...validApplication,
        jobLink,
      })
      .expect(400);

    expect(response.body.message).toBe(
      'Please provide a valid job URL.'
    );
  });
});

describe('PUT /api/applications/:id', () => {
  test('updates a field while preserving existing fields', async () => {
    const application = await createApplication();

    const response = await request(app)
      .put(`/api/applications/${application._id}`)
      .send({
        status: 'Interview',
      })
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe('Interview');
    expect(response.body.data.companyName).toBe(
      validApplication.companyName
    );
  });

  test('trims updated name fields', async () => {
    const application = await createApplication();

    const response = await request(app)
      .put(`/api/applications/${application._id}`)
      .send({
        companyName: '  Updated Company  ',
        position: '  Updated Position  ',
      })
      .expect(200);

    expect(response.body.data.companyName).toBe('Updated Company');
    expect(response.body.data.position).toBe('Updated Position');
  });

  test('ignores unknown fields during update', async () => {
    const application = await createApplication();

    const response = await request(app)
      .put(`/api/applications/${application._id}`)
      .send({
        status: 'Selected',
        unknownField: 'ignored',
      })
      .expect(200);

    expect(response.body.data.status).toBe('Selected');
    expect(response.body.data.unknownField).toBeUndefined();
  });

  test('clears an interview date with an empty string', async () => {
    const application = await createApplication();

    const response = await request(app)
      .put(`/api/applications/${application._id}`)
      .send({
        interviewDate: '',
      })
      .expect(200);

    expect(response.body.data.interviewDate).toBeUndefined();
  });

  test('validates the final record for partial updates', async () => {
    const application = await createApplication();

    const response = await request(app)
      .put(`/api/applications/${application._id}`)
      .send({
        status: 'Pending',
      })
      .expect(400);

    expect(response.body.message).toBe(
      'Please provide a valid application status.'
    );
  });

  test('returns 404 for an unknown valid ObjectId', async () => {
    const unknownId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .put(`/api/applications/${unknownId}`)
      .send({
        status: 'Rejected',
      })
      .expect(404);

    expect(response.body.message).toBe('Application not found.');
  });

  test('returns 400 for a malformed ObjectId', async () => {
    const response = await request(app)
      .put('/api/applications/not-an-object-id')
      .send({
        status: 'Rejected',
      })
      .expect(400);

    expect(response.body.message).toBe(
      'Invalid application ID.'
    );
  });
});

describe('DELETE /api/applications/:id', () => {
  test('deletes an existing application', async () => {
    const application = await createApplication();

    const response = await request(app)
      .delete(`/api/applications/${application._id}`)
      .expect(200);

    expect(response.body).toEqual({
      success: true,
      message: 'Application deleted successfully.',
    });

    await expect(
      Application.findById(application._id)
    ).resolves.toBeNull();
  });

  test('returns 404 for an unknown valid ObjectId', async () => {
    const unknownId = new mongoose.Types.ObjectId();

    const response = await request(app)
      .delete(`/api/applications/${unknownId}`)
      .expect(404);

    expect(response.body.message).toBe('Application not found.');
  });

  test('returns 400 for a malformed ObjectId', async () => {
    const response = await request(app)
      .delete('/api/applications/not-an-object-id')
      .expect(400);

    expect(response.body.message).toBe(
      'Invalid application ID.'
    );
  });
});

describe('GET /api/applications/stats', () => {
  test('returns zero counts for an empty database', async () => {
    const response = await request(app)
      .get('/api/applications/stats')
      .expect(200);

    expect(response.body).toEqual({
      success: true,
      data: {
        total: 0,
        applied: 0,
        interview: 0,
        selected: 0,
        rejected: 0,
      },
    });
  });

  test('returns counts by status', async () => {
    await createApplication({ status: 'Applied' });
    await createApplication({
      companyName: 'Interview Company',
      status: 'Interview',
    });
    await createApplication({
      companyName: 'Selected Company',
      status: 'Selected',
    });
    await createApplication({
      companyName: 'Rejected Company',
      status: 'Rejected',
    });

    const response = await request(app)
      .get('/api/applications/stats')
      .expect(200);

    expect(response.body.data).toEqual({
      total: 4,
      applied: 1,
      interview: 1,
      selected: 1,
      rejected: 1,
    });
  });
});

describe('Routing and error middleware', () => {
  test('returns 404 for an unknown route', async () => {
    const response = await request(app)
      .get('/api/unknown')
      .expect(404);

    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain('Route not found');
  });

  test('returns 400 for malformed JSON', async () => {
    const response = await request(app)
      .post('/api/applications')
      .set('Content-Type', 'application/json')
      .send('{"companyName":')
      .expect(400);

    expect(response.body).toEqual({
      success: false,
      message: 'Invalid JSON request body.',
    });
  });

  test('health check returns API status', async () => {
    const response = await request(app)
      .get('/')
      .expect(200);

    expect(response.body).toEqual({
      success: true,
      message: 'InternTrack API is running',
    });
  });
});
