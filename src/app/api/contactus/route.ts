import { NextResponse } from 'next/server';
import dbConnect from '../lib/dbConnect';
import Contact from '../models/Contact';

async function parseBody(request: Request) {
    const contentType = request.headers.get('content-type') || '';

    if (contentType.includes('application/json')) {
        return request.json();
    }

    const formData = await request.formData();

    return {
        name: formData.get('name')?.toString() ?? '',
        email: formData.get('email')?.toString() ?? '',
        subject: formData.get('subject')?.toString() ?? '',
        message: formData.get('message')?.toString() ?? '',
    };
}

export async function POST(request: Request) {
    try {
        await dbConnect();

        const body = await parseBody(request);
        const { name, email, subject, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json(
                { success: false, error: 'Name, email, and message are required.' },
                { status: 400 }
            );
        }

        const newContact = new Contact({ name, email, subject: subject || '', message });
        const savedContact = await newContact.save();

        return NextResponse.json(
            { success: true, message: 'Data stored successfully!', data: savedContact },
            { status: 201 }
        );
    } catch (error) {
        console.error('Next.js API Error:', error);
        return NextResponse.json(
            { success: false, error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
