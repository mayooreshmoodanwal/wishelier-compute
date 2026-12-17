export interface ServerIntegrationStatus {
  pilotEndpointConfigured: boolean;
  regionStatusEndpointConfigured: boolean;
  paymentGatewayConfigured: boolean;
  apiBaseUrlConfigured: boolean;
}

export function getServerIntegrationStatus(): ServerIntegrationStatus {
  return {
    pilotEndpointConfigured: Boolean(process.env.PILOT_FORM_ENDPOINT?.trim()),
    regionStatusEndpointConfigured: Boolean(
      process.env.REGION_STATUS_ENDPOINT?.trim()
    ),
    paymentGatewayConfigured: Boolean(
      (process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY) ||
        (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET)
    ),
    apiBaseUrlConfigured: Boolean(
      process.env.NEXT_PUBLIC_WISHELIER_API_BASE_URL?.trim()
    ),
  };
}
