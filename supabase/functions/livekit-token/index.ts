/// <reference lib="deno.ns" />

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { create, getNumericDate } from 'https://deno.land/x/djwt@v2.8/mod.ts'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type'
}

serve(async (req) => {
  // Xử lý CORS preflight request
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: corsHeaders
    })
  }

  try {
    const { roomName, participantName, user_id, metadata } = await req.json()

    // Lấy các biến môi trường
    const LIVEKIT_API_KEY = Deno.env.get('LIVEKIT_API_KEY')
    const LIVEKIT_API_SECRET = Deno.env.get('LIVEKIT_API_SECRET')
    const LIVEKIT_WS_URL = Deno.env.get('LIVEKIT_WS_URL')

    // == THÊM LOG ĐỂ DEBUG ==
    console.log(`LiveKit API Key found: ${LIVEKIT_API_KEY ? 'Yes' : 'No'}`)
    console.log(`LiveKit WS URL found: ${LIVEKIT_WS_URL ? 'Yes' : 'No'}`)
    console.log(
      `LiveKit API Secret found: ${LIVEKIT_API_SECRET ? 'Yes' : 'No'}`
    )
    console.log(`Metadata received:`, metadata)
    // ========================

    if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !LIVEKIT_WS_URL) {
      throw new Error('LiveKit environment variables not configured')
    }

    // == SỬA LỖI QUAN TRỌNG: Chuyển đổi secret string thành CryptoKey ==
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(LIVEKIT_API_SECRET),
      {
        name: 'HMAC',
        hash: 'SHA-256'
      },
      true,
      ['sign', 'verify']
    )
    // =============================================================

    const payload = {
      iss: LIVEKIT_API_KEY,
      sub: participantName,
      iat: getNumericDate(new Date()),
      // Token có hiệu lực trong 6 giờ
      exp: getNumericDate(new Date(Date.now() + 6 * 60 * 60 * 1000)),
      video: {
        room: roomName,
        roomJoin: true,
        canPublish: true,
        canSubscribe: true,
        canPublishData: true,
        canUpdateOwnMetadata: true
      },
      // Thêm metadata vào token payload
      metadata: metadata ? JSON.stringify(metadata) : undefined
    }

    // Tạo token với header, payload, và CryptoKey đã tạo
    const token = await create(
      {
        alg: 'HS256',
        typ: 'JWT'
      },
      payload,
      key
    )

    return new Response(
      JSON.stringify({
        token,
        wsUrl: LIVEKIT_WS_URL,
        participantName,
        user_id,
        metadata // trả về metadata để debug
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json'
        }
      }
    )
  } catch (error) {
    console.error('Error generating LiveKit token:', error)
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json'
        }
      }
    )
  }
})
