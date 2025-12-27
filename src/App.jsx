import { useEffect, useState } from "react";
import "./App.css";

function App() {
	const [messages, setMessages] = useState([]);
	const [input, setInput] = useState("");

	useEffect(() => {
		window.Echo.channel("public-test").listen(".MessageReceived", (e) => {
			setMessages((prev) => [...prev, e.message]);
		});

		return () => {
			window.Echo.leave("public-test");
		};
	}, []);

	const sendMessage = async () => {
		if (!input.trim()) return;
		await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/send`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ message: input }),
		});
		setInput("");
	};

	return (
		<div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
			<h1>Reverb Real-Time Test ⚡</h1>
			<div style={{ marginBottom: "1rem" }}>
				<input
					value={input}
					onChange={(e) => setInput(e.target.value)}
					onKeyDown={(e) => e.key === "Enter" && sendMessage()}
					placeholder="Type message..."
					style={{ padding: "0.5rem", width: "300px" }}
				/>
				<button
					onClick={sendMessage}
					style={{ padding: "0.5rem 1rem", marginLeft: "0.5rem" }}>
					Send
				</button>
			</div>

			<h2>Messages (appear instantly on all tabs!):</h2>
			<ul>
				{messages.map((msg, i) => (
					<li key={i}>
						<strong>{msg}</strong>
					</li>
				))}
			</ul>

			<p>
				Open this page in 2 browser tabs → type & send → watch magic happen
				instantly!
			</p>
		</div>
	);
}

export default App;
