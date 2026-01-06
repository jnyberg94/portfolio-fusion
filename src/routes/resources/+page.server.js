import jwt from 'jsonwebtoken' 
import { JWT_SECRET } from '$env/static/private'
import { getCollection } from '$lib/server/getCollection.js'

export const load = async ({ cookies, url }) => {
    const data = {}

    data.resources = await getCollection('youtube-resources')

    let token = cookies.get('freebieToken') || url.searchParams.get('token')

    if (!token) {
        data.authorized = false
    } else {
        try {
            const payload = jwt.verify(token, JWT_SECRET)
            cookies.set('freebieToken', token, {
                path: '/',
                httpOnly: true,
                maxAge: 60 * 60 * 24 * 7 // 7 days
            })
            data.authorized = true
            data.email = payload.email
        } catch (e) {
            cookies.delete('freebieToken', { path: '/' })
            data.authorized = false
            data.error = 'Invalid or expired token'
        }
    }

    return data
}