
const mongoose = require('mongoose');
const os = require('os');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  delete process.env.MONGO_URI;

  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  mongoServer = await MongoMemoryServer.create({
    instance: {
      ip: '127.0.0.1',
      dbName: 'interntrack_test',
    },
  });

  const memoryUri = mongoServer.getUri();
  const instanceInfo = mongoServer.instanceInfo;

  if (!instanceInfo) {
    throw new Error('Temporary MongoDB instance information is unavailable.');
  }

  const parsedUri = new URL(memoryUri);

  if (
    parsedUri.protocol !== 'mongodb:' ||
    parsedUri.hostname !== '127.0.0.1' ||
    parsedUri.port !== String(instanceInfo.port)
  ) {
    throw new Error('Test database safety check failed.');
  }

  console.log('[TEST SETUP] Connecting to temporary MongoDB...');

  await mongoose.connect(memoryUri, {
    runtimeAdapters: { os },
  });

  console.log('[TEST SETUP] Mongoose connected successfully.');
}, 60000);

beforeEach(async () => {
  if (mongoose.connection.readyState === 1 && mongoose.connection.db) {
    await mongoose.connection.db.dropDatabase();
  }
});

afterAll(async () => {
  try {
    await mongoose.disconnect();
  } finally {
    if (mongoServer) {
      await mongoServer.stop();
    }

    delete process.env.MONGO_URI;
  }
});
