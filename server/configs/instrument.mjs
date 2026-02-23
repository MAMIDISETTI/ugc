import * as Sentry from "@sentry/node";

Sentry.init({
    dsn: "https://6aebfaae78f7b0ace6a09cf1686fe1a2@o4510873572605952.ingest.us.sentry.io/4510873583484928",
    // Setting this option to true will send default PII data to Sentry.
    // For example, automatic IP address collection on events
    sendDefaultPii: true,
  });


