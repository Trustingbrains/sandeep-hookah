import React from "react";
import Section from "../components/Section";
import AccountTile from "../components/AccountTile";
import wallet from "../../assets/wallet.png";
import cardPayment from "../../assets/card-payment.png";
import share from "../../assets/share.png";
import info from "../../assets/info.png";
import padlock from "../../assets/padlock.png";
import bellIcon from "../../assets/bell.png";
import logoutIcon from "../../assets/logout.png";
import heart from "../../assets/heart.png";
import list from "../../assets/list.png";
import contact from "../../assets/contact.png";
import paperBag from "../../assets/paper-bag.png";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // 👈 import AuthContext

const Account: React.FC = () => {
  const navigate = useNavigate();
  const { logout, phone } = useAuth(); // 👈 context se logout & phone

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");
    if (confirmed) {
      logout(); // 👈 context logout call → isLoggedIn = false
      navigate("/login"); // redirect to login
    }
  };

  return (
    <div className="bg-gray-100 text-black min-h-screen">
      <div className="bg-white py-4 px-4 border-b">
        <div className="text-xl font-bold text-black">Account</div>
        <div className="text-gray-600 text-sm">
          📞 {phone ? phone : "Not logged in"}
        </div>
        <div className="mt-3 bg-yellow-100 text-yellow-800 px-4 py-2 rounded-md text-sm cursor-pointer">
          🎂 Add your birthday - <span className="underline">Enter details</span>
        </div>
      </div>

      {/* Quick Access Tiles */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 bg-white p-4">
        <div className="text-center text-sm font-medium text-gray-700">
          <img src={wallet} alt="Wallet" className="h-10 w-10 mx-auto mb-1" />
          Wallet
        </div>
        <div className="text-center text-sm font-medium text-gray-700">
          <img src={contact} alt="Support" className="h-10 w-10 mx-auto mb-1" />
          Support
        </div>
        <div className="text-center text-sm font-medium text-gray-700">
          <img src={cardPayment} alt="Payments" className="h-10 w-10 mx-auto mb-1" />
          Payments
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-2 sm:px-6 lg:px-8">
        {/* Your Information */}
        <Section title="Your Information">
          <div className="grid grid-cols-1 text-black sm:grid-cols-2 gap-2">
            <Link to={"/myorder"}>
              <AccountTile icon={paperBag} label="Your orders" />
            </Link>
            <AccountTile icon={heart} label="Your wishlist" />
            <AccountTile icon={list} label="Bookmarked recipes" />
            <AccountTile icon={padlock} label="Address book" />
          </div>
        </Section>

        {/* Other Info */}
        <Section title="Other Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <AccountTile icon={share} label="Share the app" />
            <AccountTile icon={info} label="About us" />
            <AccountTile icon={padlock} label="Account privacy" />
            <AccountTile icon={bellIcon} label="Notification preferences" />

            {/* Logout with confirmation */}
            <div onClick={handleLogout} className="cursor-pointer hover:text-[red]">
              <AccountTile icon={logoutIcon} label="Log out" />
            </div>
          </div>
        </Section>
      </div>

      <div className="text-center text-xs text-gray-500 py-4">
        Hookah v2.1
      </div>
    </div>
  );
};

export default Account;
