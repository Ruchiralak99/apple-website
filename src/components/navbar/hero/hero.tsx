import { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.playbackRate = 2;
      const playPromise = video.play();
     
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log("Autoplay prevented:", error);
        });
      }
    }
  }, []);

  return (
    <section id="hero">
      <div>
        <h1 className="text-white mt-20 text-3xl">MacBook Pro</h1>
       <div className="flex justify-center mt-2">
  <img src="/title.png" className="w-2/3" alt="MacBook Title" />
</div>

      </div>

      <video
        ref={videoRef}
        src="/videos/hero.mp4"
        muted
        playsInline
        loop
      />

     <button className="text-white bg-white/20 backdrop-blur-md border border-white/30 py-2 px-8 rounded-lg hover:bg-white/30 transition">
  Buy
</button>

    
    </section>
  );
};

export default Hero;
