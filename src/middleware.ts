import { NextRequest, NextResponse } from 'next/server';

export async function middleware(req: NextRequest) {
    const url = req.nextUrl.clone();

    // ログ
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.nextUrl.pathname}`);

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!_next|favicon.ico).*)'],
};