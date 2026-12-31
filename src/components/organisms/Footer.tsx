import { Copyright } from "@phosphor-icons/react";
import toast from "react-hot-toast";
import type { Profile } from "@/core/models";
import { clipboardService } from "@/core/services/ClipboardService";
import { Button } from "@/components/ui/button";
import { SmartImage } from "@/components/atoms/SmartImage";
import { SocialLinks } from "@/components/molecules/SocialLinks";

interface FooterProps {
  profile: Profile;
}

export function Footer({ profile }: FooterProps) {
  const year = new Date().getFullYear();

  const handleCopyEmail = async () => {
    await clipboardService.copy(profile.email);
    toast.success(profile.labels.emailCopied);
  };

  return (
    <div className="w-full h-fit text-black mt-[8em] px-[2em] xl:px-[12em]">
      <div className="w-full h-fit flex justify-center">
        <div className="font-zain w-full h-full bg-gradient-to-bl from-sky-300 to-sky-200 rounded-3xl text-[#1c3c63] lg:flex justify-between items-center p-12">
          <div className="lg:w-fit w-full h-fit">
            <h1 className="text-3xl md:text-5xl lg:text-7xl text-center lg:text-left">
              {profile.footer.title}
            </h1>
            <h2 className="text-md md:text-lg lg:text-xl lg:mt-[-0.5em] text-center lg:text-left">
              {profile.footer.subtitle}
            </h2>
          </div>
          <div className="w-full lg:w-fit h-fit gap-3 flex justify-center mt-6 lg:mt-0">
            <Button
              asChild
              variant="unstyled"
              className="w-fit h-fit px-6 py-2 border-3 border-[#1c3c63] rounded-full text-[#1c3c63] cursor-pointer text-xl"
            >
              <a href={profile.footer.ctaUrl}>{profile.footer.ctaLabel}</a>
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full h-fit pt-12">
        <div className="text-sm flex justify-center">
          <button
            onClick={handleCopyEmail}
            className="border-2 border-black px-4 py-2 rounded-full cursor-pointer"
          >
            {profile.email}
          </button>
        </div>
        <div className="w-full h-[2px] bg-gray-300 mt-3 mb-3"></div>
        <div className="lg:flex justify-between items-center">
          <div className="w-full md:w-fit h-fit flex items-center justify-center">
            <div className="w-fit h-fit relative p-8 hidden md:block">
              <SmartImage src={profile.footer.logo} alt={profile.footer.logoAlt} fill />
            </div>
            <p className="font-zain text-4xl text-center text-[#1c3c63] mt-2">
              {profile.footer.name}
            </p>
          </div>
          <SocialLinks socials={profile.socials} />
        </div>
        <div className="w-full h-[2px] bg-gray-300 mt-3"></div>
        <div className="flex justify-center items-center text-xs text-gray-400 py-3 gap-1">
          <span>
            {profile.location} ~ {profile.footer.tagline}{" "}
          </span>
          <span>
            <Copyright size={16} />
          </span>
          <span data-testid="copyright-year">{year}</span>
        </div>
      </div>
    </div>
  );
}
