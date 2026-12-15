import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <main className={`p-24 ${inter.className}`}>
      <div className="">
        <div className="mb-12">
          <h1 className="sr-only">htmelvis web design</h1>
          <Image
            className="relative"
            src="/logo.png"
            alt="htmelvis logo"
            width={150}
            height={37}
            priority
          />
        </div>
        <h2 className="text-3xl font-bold mb-8">
          Hi, I'm Ed. I design and build websites.
        </h2>
        <div className="max-w-lg">
          <p>
            Currently a UX Engineer @{" "}
            <a className="underline text-blue-500" href="https://pipe.com">
              Verily former Growth Engineer @ Pipe
            </a>
            . I get a kick out of working on tech that helps businesses get the
            capital they need, when they need it.
          </p>
          <p className="mt-5">
            Hit me up if you have a project you'd like to discuss or just want
            to say hi, feel free to reach out.{" "}
            <span className="text-blue-500">ed@htmelvis.com</span>
          </p>
        </div>
      </div>
    </main>
  );
}
