import React from "react";
import { Link } from "react-router-dom";
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillMail,
  AiFillTwitterCircle,
} from "react-icons/ai";

function Footer() {
  const socialIcons = [
    { name: "GitHub", icon: <AiFillGithub />, link: "https://github.com/" },
    { name: "Linkedin", icon: <AiFillLinkedin />, link: "https://www.linkedin.com/in/" },
    { name: "Instagram", icon: <AiFillInstagram />, link: "https://www.instagram.com/" },
    { name: "Mail", icon: <AiFillMail />, link: "mailto:@gmail.com" },
    { name: "Twitter", icon: <AiFillTwitterCircle />, link: "https://twitter.com/" },
  ];

  return (
    <>
      {/* Full-width horizontal line */}
      <div className="w-full">
        <hr className="w-full border-t border-gray-300" />
      </div>

      {/* Footer Content */}
      <div className="w-full flex flex-col items-center justify-center py-4">
        <p className="font-semibold text-lg text-gray-600">Made by Rishav ⚡</p>
        <div className="flex items-center justify-center gap-5 mt-2">
          {socialIcons.map((item, index) => (
            <Link key={index} to={item.link} target="_blank" rel="noopener noreferrer">
              {item.icon}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Footer;
