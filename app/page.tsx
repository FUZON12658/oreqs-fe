import Image from "next/image";
import React from "react";

const page = () => {
  const countries = [
    {
      name: "Australia",
      flag: "https://flagcdn.com/w320/au.png",
      phone: "+61 12356 356",
      email: "connect@eoreos.au",
      countryLabel: "AUSTRALIA",
    },
    {
      name: "USA",
      flag: "https://flagcdn.com/w320/us.png",
      phone: "+1 123 456 7890",
      email: "connect@eoreos.us",
      countryLabel: "USA",
    },
    {
      name: "Canada",
      flag: "https://flagcdn.com/w320/ca.png",
      phone: "+1 123 456 7890",
      email: "connect@eoreos.ca",
      countryLabel: "CANADA",
    },
    {
      name: "United Kingdom",
      flag: "https://flagcdn.com/w320/gb.png",
      phone: "+44 123 456 7890",
      email: "connect@eoreos.uk",
      countryLabel: "UNITED KINGDOM",
    },
    {
      name: "Nepal",
      flag: "https://flagcdn.com/w320/np.png",
      phone: "+977 123 456 7890",
      email: "connect@eoreos.np",
      countryLabel: "NEPAL",
    },
  ];
  return (
    <div className="flex items-center justify-center h-screen w-screen overflow-x-hidden">
      <div className="w-360 h-200 relative mx-auto my-auto ">
        <div className="bg-text w-180 h-125 absolute -left-40 -top-40">
          <Image src={`/bgtex.svg`} alt="oreqs-logo" fill />
        </div>
        <div className="w-125 h-37.5 absolute top-55  left-[50%] -translate-x-[55%]">
          <Image src={`/logo.svg`} alt="oreqs-logo" fill />
        </div>
        <div className="section-for-logo-and-text flex items-center justify-center absolute top-110.5 gap-20">
          <div className="text-[3.75rem] text-black">
            Your Platform for <br />
            <strong>Smarter</strong> Growth
          </div>
          <div className="separator border h-38 border-r-gray-200"></div>
          <div className="">
            <span className="text-[1.5rem] text-[#b4b4b4]">
              TOP BRANDS ARE ALREADY USING OREQS
            </span>
            <div className="flex items-center justify-between mt-8 gap-10">
              <div className="h-[4.0938rem] w-52 relative">
                <Image src={`/edupark.png`} alt="edupark" fill />
              </div>
              <div className="h-[4.0938rem] w-52 relative">
                <Image src={`/himjava.png`} alt="edupark" fill />
              </div>
              <div className="h-[4.0938rem] w-52 relative">
                <Image src={`/wonderland.png`} alt="edupark" fill />
              </div>
            </div>
          </div>
        </div>
        <div className="footer absolute top-182.5 w-full flex items-end justify-between">
          <div className="flags">
            <span className="text-[#b4b4b4] text-[1.5rem]">AVAILABLE IN</span>
            <div className="flex gap-5 justify-center items-center flex-wrap">
              {countries.map((country, index) => (
                <div key={index} className="relative group cursor-pointer">
                  {/* Flag */}
                  <img
                    src={country.flag}
                    alt={country.name}
                    className=" h-[2rem] transition-all duration-300"
                  />

                  {/* Popup Card */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                    <div className="bg-gradient-to-br from-blue-900 to-indigo-800 rounded-2xl p-6 min-w-[280px] shadow-2xl">
                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/20 relative">
                        <div className="rounded-lg p-2 flex items-center justify-center relative">
                          <img
                            src="logolt.svg"
                            alt="E3 OREOS"
                            className="w-40 h-20 object-contain"
                          />
                          <div>
                            <p className="text-white/90 font-semibold text-[1rem] uppercase -translate-y-4 whitespace-nowrap">
                              {country.countryLabel}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Name */}
                      <div className="text-white font-semibold mb-3 text-base">
                        Mr. Dipendra Pathak
                      </div>

                      {/* Contact Details */}
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center gap-2.5 text-white text-sm">
                          <svg
                            className="w-[18px] h-[18px] opacity-80"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                          </svg>
                          <a
                            href={`tel:${country.phone}`}
                            className="hover:opacity-80 transition-opacity"
                          >
                            {country.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-2.5 text-white text-sm">
                          <svg
                            className="w-[18px] h-[18px] opacity-80"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                          </svg>
                          <a
                            href={`mailto:${country.email}`}
                            className="hover:opacity-80 transition-opacity"
                          >
                            {country.email}
                          </a>
                        </div>
                      </div>

                      {/* Arrow */}
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[ border-t-indigo-800"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="contactinfo flex flex-col items-start ">
            <span className="text-[#b4b4b4] text-[1.5rem]">CONTACT</span>
            <span className="text-black text-[2rem] font-bold">
              sales@oreqs.com
            </span>
          </div>
          {/* <div className="tos">
            <span className="text-[#b4b4b4] text-[1.5rem]">
              <span className="cursor-pointer hover:text-black">
                TERMS OF USE{" "}
              </span>
              |{" "}
              <span className="cursor-pointer hover:text-black">
                PRIVACY POLICY
              </span>
            </span>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default page;
