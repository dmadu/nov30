// Pass-through placeholder. Task 1.5 completes role enforcement.
export = async function hasRequiredRole(
  _req: SailsRequest,
  _res: SailsResponse,
  proceed: () => void,
): Promise<void> {
  return proceed();
};
