import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { useState } from "react";

export default function PasswordReset() {
	const { forgotPassword } = useAuth();
	const [email, setEmail] = useState("");
	const [emailRequired, setEmailRequired] = useState(false);

	return (
		<form
			className="w-1/2 space-y-4"
			onSubmit={e => {
				e.preventDefault();

				if (!email) {
					setEmailRequired(true);
					return;
				}
				setEmailRequired(false);
				forgotPassword.mutate(email);
			}}
		>
			<div className="flex flex-col space-y-3 mb-8">
				<div className="text-center flex flex-col space-y-3">
					<h3 className="font-bold text-3xl">Password Reset</h3>
					<p>
						Already have an account?{" "}
						<Link to="/sign-in" className="hover:underline text-blue-800">
							Sign In!
						</Link>
					</p>
					<p>
						Don't have an account?{" "}
						<Link to="/sign-up" className="hover:underline text-blue-800">
							Sign Up!
						</Link>
					</p>
				</div>
				<div className="flex flex-col mt-5">
					<label htmlFor="email" className="text-sm mb-2 text-slate-800">
						Email <span className="ml-1 text-red-600">*</span>
					</label>
					<input
						type="email"
						id="email"
						name="email"
						className="px-2 py-2.5 rounded-md border border-gray-400"
						value={email}
						onChange={e => setEmail(e.target.value)}
					/>
					{emailRequired && (
						<p className="text-red-600 text-sm mt-1">Email is required</p>
					)}
				</div>
			</div>
			<button
				type="submit"
				className="w-full hover:cursor-pointer mt-5 py-3.5 rounded-md bg-novice-ink-blue text-sm text-white font-bold"
			>
				Reset Password
			</button>
		</form>
	);
}
