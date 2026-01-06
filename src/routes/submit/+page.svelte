<script>
	import Input from '$lib/form/input.svelte';
	import Checkbox from '$lib/form/checkbox.svelte';
	import Submit from '$lib/form/submit.svelte';
	import { trackEvent } from '$lib/utils/ga';

	let name = $state('');
	let email = $state('');
	let figmaLink = $state('');
	let checked = $state(true);
	let consentError = $state(false);
	let fieldError = $state(false);
	let customError = $state('');
	let success = $state(false);

	async function submitHandler() {
		if (!checked) {
			consentError = true;
			return;
		}

		const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
		const isValidLink = /https:\/\/www\.figma\.com\/design\/[a-zA-Z0-9]{22}.*/.test(figmaLink);

		if (!isValidEmail || !isValidEmail) {
			fieldError = true;
			return;
		}

		const response = await fetch('api/transactional-email/submit', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({
				name,
				email,
				figmaLink,
				checked
			})
		});

		const data = await response.json();

		if (data.error) {
			customError = data.error;
			trackEvent('submit_form_error', 'form', data.error)
		} else if (data.success) {
			success = true;
			name = '';
			email = '';
			figmaLink = '';
			trackEvent('submit_form_success', 'form', 'submit_work_success')
		}
	}
</script>

<div class="submit-cont">
	<h1 class="heading">
		Submit your designs for a change to<br class="mobile-br" /> have them redesigned on Youtube!
	</h1>
	<div class="form-cont">
		<div class="upper-cont">
			<Input bind:value={name} label="Name" placeholder="Kole" />
			<Input bind:value={email} label="Email" placeholder="panic@thedis.co" />
		</div>
		<Input
			bind:value={figmaLink}
			label="Figma Link"
			subtext="Please make sure I can duplicate/edit the file"
			placeholder="https://www.figma.com/design/dVOm4fzmYgQG39a4ty62XR..."
		/>

		<Checkbox
			bind:value={checked}
			content="I understand by submitting my work it may be<br>featured and/or redesigned in a Youtube video"
		/>

		<Submit placeholder="Submit" submitAction={submitHandler} onclick={()=> trackEvent('link_click', 'navigate', 'resources')} />

		{#if consentError}
			<div class="error-cont">
				<h4>Please consent to be featured in a Youtube video</h4>
			</div>
		{/if}

		{#if fieldError}
			<div class="error-cont">
				<h4>Your email or figma link is not in the right format</h4>
			</div>
		{/if}

		{#if customError}
			<div class="error-cont">
				<h4>{customError}</h4>
			</div>
		{/if}

		{#if success}
			<div class="success-cont">
				<h4>Your submission was successfully received, hooray!</h4>
			</div>
		{/if}
	</div>
</div>

<style>
	.submit-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		height: calc(100vh - var(--xxxl));
	}

	.upper-cont {
		display: flex;
		flex-direction: row;
		gap: var(--md);
	}

	.heading {
		text-align: center;
		margin: 0 var(--side-margin);
		margin-bottom: var(--xxl);
	}

	.form-cont {
		max-width: 700px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--lg);
	}

	.error-cont,
	.success-cont {
		padding: var(--xs) var(--md);
		border-radius: var(--xs);
	}

	.error-cont {
		background-color: var(--error-bg);
		border: 1px solid var(--error);
	}

	.success-cont {
		background-color: var(--success-bg);
		border: 1px solid var(--success);
	}

	@media screen and (max-width: 930px) {
		.heading {
			margin-top: 10vh;
		}

		.upper-cont {
			flex-direction: column;
			width: 100%;
		}

		.mobile-br {
			display: none;
		}
	}
</style>
