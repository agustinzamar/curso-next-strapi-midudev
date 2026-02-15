import qs from 'qs'
import { AuthResponse, HomePageData, StrapiResponse } from '@/types/strapi';

export const BASE_URL = process.env.STRAPI_BASE_URL;

export async function registerUserService(userData: object): Promise<AuthResponse> {

    try{
        const res = await fetch(`${BASE_URL}/api/auth/local/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await res.json();

        return data;

    }catch(error){
        console.error("Error fetching Strapi data:", error);
        throw error
    }

}

export async function loginUserService(userData: object): Promise<AuthResponse> {

    try{
        const res = await fetch(`${BASE_URL}/api/auth/local`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await res.json();

        return data
     }catch(error){
        console.error("Error fetching Strapi data:", error);
        throw error
    }
}

export async function getUser(jwt: string): Promise<string | null> {
    try{
        const res = await fetch(`${BASE_URL}/api/users/me`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${jwt}`
            },
        });


        if (!res.ok) {
            return null
        }

        const data = await res.json();

        console.log(data)

        return data
     }catch(error){
        console.error("Error fetching Strapi data:", error);
        return null
    }
}

export async function getHomePageData(): Promise<HomePageData> {
   'use cache'

    const params = {
        populate: {
            sections: {
                on: {
                    'layout.hero-section': {
                        populate: {
                            banner: {
                                fields: ['url', 'alternativeText', 'caption']
                            },
                            cta: {
                                populate: true,
                            }
                        }
                    }
                }
            }
        }
    }

    const response = await getStrapiData<HomePageData>('/api/home-page', params)

    if (!response) {
        throw new Error("Failed to fetch home page data")
    }

    return response?.data
}

export async function getStrapiData<T = unknown>(endpoint: string, params?: object): Promise<StrapiResponse<T> | null> {

    if (!BASE_URL) {
        console.error("STRAPI_BASE_URL is not defined in environment variables");
        return null;
    }

    const queryString = params ? `?${qs.stringify(params)}` : '';

    try {
        // Ensure only one slash between BASE_URL and endpoint
        const cleanBaseUrl = BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
        const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
        
        const res = await fetch(`${cleanBaseUrl}${cleanEndpoint}${queryString}`);

        if (!res.ok) {
            throw new Error(`HTTP Error! Status code ${res.status}`)
        }

        const data = await res.json();

        return data
    } catch (error) {
        console.error("Error fetching Strapi data:", error);
        return null;
    }
}

export function getStrapiMedia(url: string | null): string {
    if (url == null) return "";
    if (url.startsWith("http") || url.startsWith("//")) return url;
    
    // Handle potential double slashes
    const cleanBaseUrl = BASE_URL?.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
    const cleanUrl = url.startsWith('/') ? url : `/${url}`;
    
    return `${cleanBaseUrl}${cleanUrl}`;
}