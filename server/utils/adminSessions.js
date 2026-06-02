const adminSessions = new Map();

export const createAdminSession = (admin) => {
  const token = `admin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;

  adminSessions.set(token, {
    admin,
    expiresAt,
  });

  return token;
};

export const getAdminSession = (token) => {
  const session = adminSessions.get(token);

  if (!session) {
    return null;
  }

  if (Date.now() > session.expiresAt) {
    adminSessions.delete(token);
    return null;
  }

  return session;
};
