import { status } from 'elysia'

import type { AuthModel } from './model'
import { db } from '../../db'

export abstract class Auth {
	static async signIn({ code }: AuthModel['signInBody']) {
		const user = db
			.query('SELECT username, token FROM user WHERE code = ? LIMIT 1')
			.get(code) as { username: string; token: string } | null

		if (!user)
			throw status(
				400,
				'Invalid Code' satisfies AuthModel['signInInvalid']
			)

		return {
			user_name: user.username,
			user_token: user.token 
		}
	}
}