import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { getUser } from "./lib/strapi"

const protectedRoutes = ['/dashboard']


function checkIsProtectedRoute(path: string): boolean {
    return protectedRoutes.includes(path)
}

export async function proxy(request: NextRequest): Promise<NextResponse> {
    const currentPath = request.nextUrl.pathname

    const isProtectedRoute = checkIsProtectedRoute(currentPath)

    if(!isProtectedRoute) return NextResponse.next()


    // Ruta protegida
    try{

        const cookieStore = await cookies()
        const jwt = cookieStore.get('jwt')?.value

        if(!jwt){
            return NextResponse.redirect(new URL('/signin', request.url))
        }

        const user = await getUser(jwt)

        console.log(user)

        if(!user){
            return NextResponse.redirect(new URL('/signin', request.url))
        }

        return NextResponse.next()

    }catch(error){
        console.log(error)
        return NextResponse.next()
    }
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\..*|api).*)',
        "/dashboard",
        "/dashboard/:path*"
    ]
}