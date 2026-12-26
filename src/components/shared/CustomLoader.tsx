import Image from "next/image";

const CustomLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-screen w-full bg-black text-white">
      <div className="relative w-44 h-44 sm:w-56 sm:h-56 animate-pulse">
        <Image
          src="/images/logo2.png"
          alt="TM Fuad"
          fill
          priority
          className="object-contain brightness-0 invert"
        />
      </div>
      <div className="w-44 sm:w-56 h-1 bg-[#222] rounded-full overflow-hidden">
        <div className="w-1/2 h-full bg-white rounded-full animate-[pulse_1s_ease-in-out_infinite]" />
      </div>
    </div>
  );
};

export default CustomLoader;
