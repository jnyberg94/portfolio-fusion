export async function copyEmail() {
    if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText('hello@kolejain.com')
        return { success: true }
    } else {
        alert('Clipboard not supported.');
        return { success: false }
    }
}