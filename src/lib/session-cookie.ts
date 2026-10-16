/** The staff session cookie is named fv_session, as listed in the Cookie Policy (W-03). */
export const SESSION_COOKIE = "fv_session";

/** The Cookie Policy lists fv_session as a session cookie, so the long expiry the library sets is dropped (a removal keeps maxAge 0). */
export function sessionOnly<T extends { maxAge?: number; expires?: Date }>(o: T): T {
  if (!o || !(Number(o.maxAge) > 0)) return o;
  const { maxAge: _m, expires: _e, ...rest } = o; void _m; void _e;
  return rest as T;
}

