import { writable } from 'svelte/store';

export const isVerified = writable(false);
export const firstTimeVerify = writable(false);
export const activeSuccess = writable(false);

export async function checkVerification(currentPage) {
    if (localStorage.getItem('verified') === 'true') {
        isVerified.set(true);
        return;
    }
    
    const url = new URL(window.location.href);
    const token = url.searchParams.get('token');
    if (!token) return;
    
    const res = await fetch('/api/transactional-email/verify-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            token,
            tag: currentPage
         })
    });
    
    if (res.ok) {
        localStorage.setItem('verified', 'true');
        isVerified.set(true);
        firstTimeVerify.set(true);
        activeSuccess.set(true);
        setTimeout(() => activeSuccess.set(false), 5000);
        
        url.searchParams.delete('token');
        history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
}