/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export async function generateContent(prompt: string, systemInstruction?: string): Promise<string> {
  try {
    const res = await fetch('/api/ai/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, systemInstruction }),
    });
    if (!res.ok) {
      throw new Error('API server returned error status');
    }
    const data = await res.json();
    return data.text || '';
  } catch (error) {
    console.error('Error generating AI content via proxy:', error);
    throw error;
  }
}

export interface AINewsletterResponse {
  subject: string;
  body: string;
}

export async function generateNewsletter(): Promise<AINewsletterResponse> {
  try {
    const res = await fetch('/api/ai/newsletter', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) {
      throw new Error('Newsletter dispatch server error');
    }
    const data = await res.json();
    return {
      subject: data.subject || '',
      body: data.body || '',
    };
  } catch (error) {
    console.error('Error in newsletter AI proxy:', error);
    throw error;
  }
}
