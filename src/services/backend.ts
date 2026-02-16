import { BACKEND_URL } from '../configs';

export interface LicenseRequest {
  user_address: string;
  tool_id: string;
}

export interface LicenseResponse {
  tool_id: string;
  user: string;
  expires_at: string;
  nonce: string;
  signature_r: string;
  signature_s: string;
  signature_v: string;
  price: string;
  contract_address: string;
}

export async function requestLicense(req: LicenseRequest): Promise<LicenseResponse> {
  const response = await fetch(`${BACKEND_URL}/api/v1/license/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'License request failed');
  }
  const data = await response.json();
  return data.data;
}

export async function verifyAccess(userAddress: string, toolId: string): Promise<any> {
  const response = await fetch(`${BACKEND_URL}/api/v1/access/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_address: userAddress, tool_id: toolId }),
  });
  return response.json();
}
