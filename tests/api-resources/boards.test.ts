import { describe, test, expect } from "vitest"
import Logchimp from '@logchimp/sdk';

const client = new Logchimp({
  apiKey: 'My API Key',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource boards', () => {
  // Prism tests are disabled
  test('list', async () => {
    const responsePromise = client.boards.list();
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  // Prism tests are disabled
  test('list: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.boards.list(
        { created: 'created', limit: 'limit', page: 'page' },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Logchimp.NotFoundError);
  });
});
