const DEMO_USERS = {
  'seller@demo.com': {
    uid: 'seller-demo-1',
    email: 'seller@demo.com',
    displayName: 'Demo Seller',
    role: 'seller',
    token: 'demo-seller-token',
  },
  'admin@demo.com': {
    uid: 'admin-demo-1',
    email: 'admin@demo.com',
    displayName: 'Demo Admin',
    role: 'admin',
    token: 'demo-admin-token',
  },
};

export const authAPI = {
  async login({ email, password }) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const normalizedPassword = String(password || '').trim();

    if (!normalizedEmail || !normalizedPassword) {
      throw new Error('Email and password are required.');
    }

    const demoUser = DEMO_USERS[normalizedEmail];

    if (!demoUser || normalizedPassword !== 'seller123') {
      throw new Error('Invalid email or password. Use seller@demo.com / seller123.');
    }

    return {
      ...demoUser,
      isAuthenticated: true,
    };
  },

  async signup({ name, email, password }) {
    if (!name || !email || !password) {
      throw new Error('All fields are required.');
    }

    return {
      uid: `user-${Date.now()}`,
      email,
      displayName: name,
      role: 'buyer',
      token: 'demo-user-token',
    };
  },

  async forgotPassword(email) {
    if (!email) {
      throw new Error('Email is required.');
    }

    return { sent: true };
  },
};
