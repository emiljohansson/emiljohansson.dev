import { type NextRequest } from 'next/server'
import { redirect } from 'next/navigation'
import crypto from 'crypto'

export async function GET(request: NextRequest) {
	console.log('GET /login/authorize')
	// 	const authCodes =
	// 		(await kv.get<{
	// 			[key: string]: number
	// 		}>('auth-codes')) || {}
	const authCodes: { [key: string]: number } = {}
	console.log({ authCodes })

	const responseType = request.nextUrl.searchParams.get('response_type')
	const clientId = request.nextUrl.searchParams.get('client_id')
	const redirectUri = request.nextUrl.searchParams.get('redirect_uri')
	const scope = request.nextUrl.searchParams.get('scope')
	const nonce = request.nextUrl.searchParams.get('nonce')

	console.log({
		responseType,
		clientId,
		redirectUri,
		scope,
		nonce,
	})

	// Only redirect within this site, otherwise anyone can use it to disguise a link
	const { origin } = request.nextUrl
	if (
		!redirectUri ||
		!URL.canParse(redirectUri, origin) ||
		new URL(redirectUri, origin).origin !== origin
	) {
		return new Response('Invalid redirect_uri', { status: 400 })
	}

	const code = crypto.randomBytes(16).toString('hex')
	authCodes[code] = new Date(Date.now() + 60000).getTime()
	console.log({ code, authCodes })
	// 	await kv.set('auth-codes', authCodes)

	// const codeVerifier = generateCodeVerifier()
	// const codeChallenge = base64UrlEncode(
	// 	crypto.createHash('sha256').update(codeVerifier).digest(),
	// )
	// const isMatching = verifyPKCE(codeVerifier, codeChallenge)
	// // console.log({ codeVerifier, codeChallenge, isMatching })
	// // console.log(userAgent({ headers: headers() as Headers }))
	// const authCodes = getCache<{ [key: string]: boolean }>('authCodes')
	// const found = authCodes?.[authCode]

	// if (!found) {
	// 	return NextResponse.json({
	// 		enteredCode: authCode,
	// 		error: 'not found',
	// 	})
	// }

	const redirectUrl = new URL(redirectUri, origin)
	redirectUrl.searchParams.set('code', code)

	return redirect(redirectUrl.toString())
}
