import { Stereo } from "@/components/Stereo";

export function Contact() {
	return (
		<section id="contact" className="flip w-full py-20 md:py-28">
			<div className="container mx-auto px-5 md:px-8">
				<h2 className="text-2xl font-bold md:text-3xl">Get in touch</h2>
				<p className="mt-2 max-w-[40rem] opacity-75 md:text-lg">
					Have a question or want to work together? Feel free to contact me!
				</p>

				<a
					href="mailto:mualee072@gmail.com"
					className="display mt-12 block w-fit text-[clamp(1.35rem,5.7vw,5.6rem)] md:mt-16"
				>
					<Stereo>mualee072@gmail.com</Stereo>
				</a>

				<dl className="mt-12 grid gap-8 md:mt-16 md:grid-cols-[auto_1fr] md:gap-20 md:text-lg">
					<div>
						<dt className="opacity-75">Phone</dt>
						<dd className="font-bold">
							<a href="tel:+8562055188317" className="underline-offset-4 hover:underline">
								20 55188317
							</a>
						</dd>
					</div>
					<div>
						<dt className="opacity-75">Location</dt>
						<dd className="font-bold">
							Khok Va Village, Luang Prabang City, Luang Prabang Province, Laos
						</dd>
					</div>
				</dl>
			</div>
		</section>
	);
}
