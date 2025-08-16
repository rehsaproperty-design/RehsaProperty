import { cookies } from 'next/headers'
export function setCookie(name: string, value: string){ cookies().set(name, value, { httpOnly: true, path: '/' }) }
export function clearCookie(name: string){ cookies().set(name, '', { httpOnly: true, expires: new Date(0), path: '/' }) }
export function getCookie(name: string){ return cookies().get(name)?.value ?? null }
