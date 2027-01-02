import Image from "next/image";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/tm-fuad05" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tmfuad05/" },
  { label: "X", href: "https://x.com/tm_rounded05" },
  { label: "Facebook", href: "https://www.facebook.com/tmfuad05" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white border-t border-[#222] pt-16 pb-[120px] px-[6vw] xl:px-[max(6vw,calc(50vw-620px))] text-sm">
      <div className="flex justify-center items-center gap-[2vw] font-bricolage font-extrabold text-[13vw] leading-[1.1] text-center whitespace-nowrap text-transparent [-webkit-text-stroke:1px_#555] mb-5 select-none">
        <Image
          src="/images/logo2.png"
          alt="TM Fuad logo"
          width={160}
          height={160}
          className="w-[1.05em] h-auto shrink-0 brightness-0 invert"
        />
        <span>TM FUAD</span>
      </div>

      <div className="flex flex-wrap justify-between items-center gap-4">
        <p>© {currentYear} Tanvir Mahmud Fuad</p>
        <div className="flex flex-wrap gap-5 font-semibold">
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-70 transition-opacity"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
