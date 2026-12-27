import { NextRequest, NextResponse } from 'next/server';

interface SmsRecipient {
  name: string;
  phone: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      recipients?: SmsRecipient[];
      message?: string;
    };

    const recipients = body.recipients || [];
    const message = (body.message || '').trim();

    if (!recipients.length || !message) {
      return NextResponse.json(
        { ok: false, error: 'প্রাপক ও মেসেজ উভয়ই প্রয়োজন।' },
        { status: 400 }
      );
    }

    const provider = process.env.SMS_PROVIDER || 'demo';
    const apiKey = process.env.SMS_API_KEY || '';
    const senderId = process.env.SMS_SENDER_ID || 'AlNoorERP';

    // Live Bangladeshi Gateway integration when SMS_API_KEY is configured
    if (provider === 'bulk_sms_bd' && apiKey) {
      const numbers = recipients
        .map((r) => r.phone.replace(/[^0-9]/g, ''))
        .filter(Boolean)
        .join(',');

      const url = new URL('http://bulksmsbd.net/api/smsapi');
      url.searchParams.set('api_key', apiKey);
      url.searchParams.set('type', 'text');
      url.searchParams.set('number', numbers);
      url.searchParams.set('senderid', senderId);
      url.searchParams.set('message', message);

      const res = await fetch(url.toString(), { method: 'GET' });
      const text = await res.text();

      return NextResponse.json({
        ok: res.ok,
        mode: 'live',
        provider: 'BulkSMSBD',
        count: recipients.length,
        gatewayResponse: text.slice(0, 200),
      });
    }

    if (provider === 'alpha_sms' && apiKey) {
      const numbers = recipients
        .map((r) => r.phone.replace(/[^0-9]/g, ''))
        .filter(Boolean)
        .join(',');

      const res = await fetch('https://api.sms.net.bd/sendsms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          api_key: apiKey,
          msg: message,
          to: numbers,
          sender_id: senderId,
        }),
      });
      const data = await res.json().catch(() => ({}));
      return NextResponse.json({
        ok: res.ok,
        mode: 'live',
        provider: 'Alpha SMS (sms.net.bd)',
        count: recipients.length,
        gatewayResponse: data,
      });
    }

    // Safe Demo Mode when no live SMS_API_KEY is configured
    return NextResponse.json({
      ok: true,
      mode: 'demo',
      provider: 'Demo Gateway (SMS_API_KEY যুক্ত করলে লাইভ SMS যাবে)',
      count: recipients.length,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : 'SMS পাঠাতে ত্রুটি হয়েছে' },
      { status: 500 }
    );
  }
}
