<script>
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleLogin(e) {
		e.preventDefault();
		loading = true;
		error = '';

		const response = await fetch('/api/bulk-email-dashboard/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ password })
		});

		console.log(response.ok)

		if (response.ok) {
			window.location.href = '/email/dashboard';
		} else {
			error = 'Invalid password';
			loading = false;
		}
	}
</script>

<div class="login-container">
	<form onsubmit={handleLogin}>
		<h1>Admin Login</h1>
		<input
			type="password"
			bind:value={password}
			placeholder="Enter password"
			disabled={loading}
		/>
		<button type="submit" disabled={loading}>
			{loading ? 'Logging in...' : 'Login'}
		</button>
		{#if error}
			<p class="error">{error}</p>
		{/if}
	</form>
</div>

<style>
	.login-container {
		display: flex;
		justify-content: center;
		align-items: center;
		min-height: 100vh;
		padding: 20px;
	}
	form {
		width: 100%;
		max-width: 400px;
		padding: 32px;
		background: #f5f5f5;
		border-radius: 16px;
		border: 1px solid #e0e0e0;
	}
	h1 {
		margin-bottom: 24px;
		font-size: 24px;
	}
	input {
		width: 100%;
		padding: 12px 16px;
		margin-bottom: 16px;
		border: 1px solid #e0e0e0;
		border-radius: 8px;
		font-size: 16px;
	}
	button {
		width: 100%;
		padding: 12px;
		background: #161618;
		color: white;
		border: none;
		border-radius: 8px;
		font-size: 16px;
		font-weight: 600;
		cursor: pointer;
	}
	button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
	.error {
		color: #c53030;
		margin-top: 12px;
		text-align: center;
	}
</style>