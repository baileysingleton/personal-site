"use client";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-12 px-4">
      <div className="text-center">
        <h1 className="text-4xl font-semibold">Personal Website</h1>
        <p className="mt-4 text-neutral-600">
          Landing page content will go here.
        </p>
      </div>

      <section className="max-w-xl text-center">
        <h2 className="text-xl font-semibold text-neutral-800">About me</h2>
        <p className="mt-3 text-neutral-600 leading-relaxed">
          I'm a creative based in the city, with a focus on photography and visual storytelling. When I'm not behind the camera, I like exploring new places, trying different coffee shops, and keeping an eye out for the next shot. This site is where I share some of my favorite photos and moments—thanks for stopping by.
        </p>
      </section>
    </main>
  );
}
