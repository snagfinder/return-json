export default {
	async fetch(request, env, ctx): Promise<Response> {

		return Response.json({
			request
		});

		const url = new URL(request.url);
		const path = url.pathname;

		if (path === "/contact" && request.method === "POST") {
			const formData = await request.formData();
			const name = formData.get("name");
			const email = formData.get("email");
			const message = formData.get("message");

			const botResponse = await globalThis.fetch({
				url: `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/getMe`,
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
  				body: JSON.stringify({
					chat_id: env.TELEGRAM_CHAT_ID,
					text: `${name} (${email})\n${message}`,
				})
			}).catch(e => e);

			if (botResponse instanceof Error) {
				return Response.json({
					error: botResponse.message,
				});
			}

			return Response.json({
				ok: true
			});
		}

		return Response.json({
			error: "Invalid request."
		});
	},
} satisfies ExportedHandler;
