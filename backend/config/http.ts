/**
 * Stateless HTTP middleware. No cookieParser, no session, no static serving.
 * poweredBy is omitted so no X-Powered-By header is sent.
 */
export const http = {
  middleware: {
    order: ['compress', 'bodyParser', 'router'],
  },
};
