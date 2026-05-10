import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="h-screen bg-linear-to-b  from-20% from-surface to-background">
      <header className="px-10 py-6 flex justify-between items-center border-b border-border">
        <h1 className="font-semibold text-primary text-4xl">Deploy<span className="text-text">Watch</span></h1>

        <ul className="flex gap-3 text-text">
          <li>Home</li>
          <li>About</li>
          <li>GitHub</li>
        </ul>
      </header>

      <div className="px-18 py-10">

        <section className="my-20">
          <div className="flex flex-col gap-4 w-[55%]">

            <h1 className="text-5xl font-bold">Gain Control Of Your Deployment.
              We Can Help With That
            </h1>
            <p className="w-[55%] tracking-wide font-[300] text-xl ">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolor autem ipsam vel ratione quasi minima, velit omnis, eum adipisci odio nulla aperiam quam fuga repudiandae qui possimus magnam totam soluta.</p>

            <div className="flex text-lg ">
              <p>Powered by:</p>
              <p>frameworks</p>
            </div>

            <div className="flex gap-4">
              <button className="bg-primary rounded-full hover:scale-[1.05] transition-all duration-1000 px-7 py-3 text-background">Start Now</button>
              <button className="rounded-full text-white hover:scale-[1.05] transition-all duration-1000 px-7 py-3 text-background border border-border shadow-xl ">Sign In</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
