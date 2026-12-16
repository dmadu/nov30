// Validates the Bearer token from the Authorization header only and sets req.me.
export = async function isAuthenticated(
  req: SailsRequest,
  res: SailsResponse,
  proceed: () => void,
): Promise<void> {
  const route = `${req.method} ${req.path}`;
  const reject = (): void => {
    sails.log.verbose(`isAuthenticated: rejected route=${route}`);
    return res.unauthorized();
  };

  const header = req.headers.authorization;
  if (typeof header !== 'string') {
    return reject();
  }
  const parts = header.trim().split(/\s+/);
  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer' || parts[1].length === 0) {
    return reject();
  }

  let me: UserIdentityType | null;
  try {
    me = await sails.helpers.verifyAccessToken.with({ token: parts[1] }).tolerate('invalidToken', () => null);
  } catch {
    return reject();
  }
  if (!me) {
    return reject();
  }

  req.me = me;
  sails.log.verbose(`isAuthenticated: ok oid=${me.oid} route=${route}`);
  return proceed();
};
