<script>
	import { popupState, togglePopup } from './stores/popupState';
	import Input from './form/input.svelte';
	import { browser } from '$app/environment';
	import { mobileScreen } from '$lib/stores/screenSize';
	import Checkbox from './form/checkbox.svelte';
	import Submit from './form/submit.svelte';
	import { onMount } from 'svelte';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$env/static/public';

	let { formSuccess, emailType, submitText, cornerShading = false, headingText, imageComp } = $props();

	let email = $state('');
	let checked = $state(true);
	let disable = $state(false);
	let emailInput = $state();
	let turnstileToken = $state('');
	let turnstileContainer = $state();
	let widgetId = $state(null);

	$effect(() => {
		if (browser) {
			if ($popupState) {
				scrollY = window.scrollY;
				document.body.classList.add('scroll-lock');
				document.body.style.top = `-${scrollY}px`;
				setTimeout(() => emailInput?.focus(), 50);

				// Render Turnstile when modal opens
				if (turnstileContainer && window.turnstile && !widgetId) {
					widgetId = window.turnstile.render(turnstileContainer, {
						sitekey: PUBLIC_TURNSTILE_SITE_KEY,
						callback: (token) => {
							turnstileToken = token;
							console.log('✅ Turnstile token received:', token.substring(0, 20) + '...'); // Log partial token
						},
						'error-callback': () => {
							console.error('Turnstile error');
							turnstileToken = '';
						},
						'expired-callback': () => {
							turnstileToken = '';
						},
						theme: 'light',
						size: 'normal',
						execution: 'render'
					});
				}

				function handleKeydown(event) {
					if (event.key === 'Escape') {
						togglePopup();
					}
				}
				window.addEventListener('keydown', handleKeydown);

				return () => {
					window.removeEventListener('keydown', handleKeydown);
					document.body.classList.remove('scroll-lock');
					document.body.style.top = '';
					window.scrollTo(0, scrollY);
					
					// Reset Turnstile when modal closes
					if (widgetId !== null && window.turnstile) {
						window.turnstile.reset(widgetId);
						turnstileToken = '';
					}
				};
			} else {
				document.body.classList.remove('scroll-lock');
				document.body.style.top = '';
				window.scrollTo(0, scrollY);
			}
		}
	});

	async function sendEmail(email, consented) {
		console.log('turnstileToken', turnstileToken)
		if (!turnstileToken) {
			console.error('Please complete the verification');
			return;
		}

		try {
			disable = true;

			const response = await fetch('api/transactional-email/send-email', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ 
					email, 
					consented, 
					emailType,
					turnstileToken
				})
			});

			if (response.ok) {
				togglePopup();
				formSuccess();
			} else {
				throw new Error(`Error: ${response.status}`);
			}
		} catch (error) {
			console.error('Error contacting backend:', error);
		} finally {
			disable = false;
		}
	}
</script>

<div class="modal" class:active={$popupState}>
	<div class="text-wrapper">
		{#if cornerShading}
			<div class="corner-shading"></div>
		{/if}
		<button class="close-button" onclick={togglePopup}>
			<div class="shortcut-cont">
				<h5 class="shortcut">esc</h5>
			</div>
			{#if $mobileScreen}
				<img src="/icons/x.svg" alt="close" class="icon" />
			{:else}
				<img src="/icons/x-bright.svg" alt="close" class="icon" />
			{/if}
		</button>

		<div class="text-cont">
			{@render headingText()}
		</div>

		<form class="form-cont" onsubmit={(event) => event.preventDefault()}>
			<Input
				bind:value={email}
				bind:inputElement={emailInput}
				label="Email"
				placeholder="panic@thedis.co"
				autofocus={true}
			/>

			<Checkbox
				bind:value={checked}
				content="I agree to receive emails about<br>new resources and videos"
			/>

			<!-- Turnstile widget container -->
			<div bind:this={turnstileContainer} class="turnstile-wrapper"></div>

			<Submit
				{disable}
				placeholder={submitText}
				subtext="No spam, guaranteeed"
				submitAction={() => sendEmail(email, checked)}
			/>
		</form>
	</div>
	<div class="side-wrapper">
		{@render imageComp()}
	</div>
</div>

<style>
	.modal {
		position: fixed;
		top: 50%;
		left: 50%;
		flex-direction: column;
		align-items: center;
		background-color: var(--bg-1);
		padding: var(--xxs);
		border-radius: var(--md);
		transform: translate(-50%, -50%);
		display: none;
		grid-template-columns: 1fr 240px;
		gap: var(--xxs);
		z-index: 6;
		overflow: hidden;
	}

	.modal.active {
		display: grid;
	}

	.text-wrapper {
		height: 100%;
		width: 40vw;
		min-width: 320px;
		max-width: 550px;
		border: 1px solid var(--stroke);
		border-radius: var(--md);
		padding: var(--xl) var(--xxl);
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		z-index: 2;
	}

	.side-wrapper {
		height: 100%;
		width: 100%;
		z-index: 1;
	}

	.close-button {
		position: absolute;
		display: flex;
		flex-direction: row;
		gap: var(--xxs);
		top: var(--md);
		right: var(--md);
	}

	.corner-shading {
		position: absolute;
		top: 0;
		right: 0;
		height: 160px;
		width: 160px;
		background-image: linear-gradient(-135deg, #00000067, #00000000 40%);
	}

	.shortcut-cont {
		border: 1px solid var(--bg-1);
		border-radius: var(--xs);
		padding: 2px var(--xs);
	}

	.shortcut {
		color: white;
	}

	.text-cont {
		max-width: 500px;
		margin-bottom: var(--xl);
	}

	.form-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 280px;
		gap: 16px;
	}

	.turnstile-wrapper {
		display: flex;
		justify-content: center;
		width: 100%;
	}

	@media screen and (max-width: 700px) {
		.modal {
			grid-template-columns: 1fr;
		}

		.side-wrapper {
			display: none;
		}

		.text-wrapper {
			padding: var(--xl) var(--lg);
		}
	}
</style>
