import React from 'react'

function About() {
  return (
    <div className="w-[65%] mx-auto  my-25">
      <div className="grid lg:grid-cols-2 justify-around gap-10 items-center ">
        <div>
          <div>
            <h1 className="text-4xl font-bold">Welcome To Our Page.</h1>
            <hr className="mt-5 mb-8 border-t-4 border-gray-400 w-20" />
          </div>
          <p className="text-black text-sm md:text-base leading-relaxed max-w-xl">
            Discover a world where luxury meets tranquility. We curate the
            finest handpicked resorts and premium stays globally, ensuring your
            next journey is nothing short of extraordinary. Whether you are
            looking for a serene beachfront escape, a hidden desert oasis, or an
            energetic city suite, your perfect destination is waiting.
          </p>
        </div>
        <div
          className="a w-80 h-80 "
          style={{
            clipPath:
              "polygon(20% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%)",
          }}
        >
          <img
            src="banner2.jpg"
            alt="Resort banner"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="grid lg:grid-cols-2 justify-between items-center gap-3 ">
        <div className="bg-gray-300 p-8 w-fit ">
          <img src="bed.jpg" alt="" />
        </div>
        <p>
          We believe travel is not just about changing locations. It is about
          changing your perspective. Founded in 2026, our platform was built for
          travelers who refuse to compromise on quality. We bridge the gap
          between world-class architectural design and authentic local heritage
          .From hidden desert oases to pristine overwater villas, we hand-verify
          every destination to guarantee unparalleled comfort, privacy, and
          style. You bring the dream. We provide the place.
        </p>
      </div>
    </div>
  );
}

export default About
