
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { roomName, participantName } = await req.json()
    
    const LIVEKIT_API_KEY = Deno.env.get('LIVEKIT_API_KEY')
    const LIVEKIT_API_SECRET = Deno.env.get('LIVEKIT_API_SECRET')
    const LIVEKIT_WS_URL = Deno.env.get('LIVEKIT_WS_URL')

    if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !LIVEKIT_WS_URL) {
      throw new Error('LiveKit environment variables not configured')
    }

    // Import JWT from Deno's standard library
    const { create, getNumericDate } = await import("https://deno.land/x/djwt@v2.8/mod.ts")

    const payload = {
      iss: LIVEKIT_API_KEY,
      sub: participantName,
      iat: getNumericDate(new Date()),
      exp: getNumericDate(new Date(Date.now() + 6 * 60 * 60 * 1000)), // 6 hours
      video: {
        room: roomName,
        roomJoin: true,
        canPublish: true,
        canSubscribe: true,
        canPublishData: true,
        canUpdateOwnMetadata: true,
      }
    }

    const token = await create({ alg: "HS256", typ: "JWT" }, payload, LIVEKIT_API_SECRET)

    return new Response(JSON.stringify({
      token,
      wsUrl: LIVEKIT_WS_URL,
      roomName,
      participantName
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })

  } catch (error) {
    console.error('Error generating LiveKit token:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
