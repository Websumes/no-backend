import React, { useState, useRef } from "react";
import HelpHeader from "./helpHeader";
import HelpSections from "./helpSections";
import { BuyTokensModal } from "./helpModals";
import { CoinRain, TokenMessage, CashRain } from "./helpAnimations";
import WebsumesBotWidget from "./websumesBot";
import { useDarkMode } from '../../context/DarkModeContext';
import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";
import Seo from "../../components/common/Seo";

export default function Help() {
  const { darkMode } = useDarkMode();
  const [tokenUsage, setTokenUsage] = useState(69);
  const [showCoins, setShowCoins] = useState(false);
  const [showTokenMsg, setShowTokenMsg] = useState(false);
  const [showBuyModal, setShowBuyModal] = useState(false);
  const [showCashRain, setShowCashRain] = useState(false);

  const coinTimeout = useRef();
  const msgTimeout = useRef();
  const cashTimeout = useRef();

  // Coin rain trigger handler
  const handleCoinRain = () => {
    if (coinTimeout.current) clearTimeout(coinTimeout.current);
    if (msgTimeout.current) clearTimeout(msgTimeout.current);

    setShowCoins(false);
    setShowTokenMsg(false);
    coinTimeout.current = setTimeout(() => {
      setShowCoins(true);
      coinTimeout.current = setTimeout(() => {
        setShowCoins(false);
        setShowTokenMsg(true);
        msgTimeout.current = setTimeout(() => setShowTokenMsg(false), 3000);
      }, 3000);
    }, 30);
  };

  const handleBuyTokens = (amount) => {
    setTokenUsage((prev) => prev + amount);
    setShowBuyModal(false);
  };

  return (
    <div className={`${darkMode ? "ws-app-frame ws-app-frame-dark text-white" : "ws-app-frame text-gray-900"} min-h-screen flex flex-col`}>
      <Seo path="/help" />
      {/* Coin Rain Animation */}
      <CoinRain show={showCoins} />

      {/* Token Left Message */}
      <TokenMessage showTokenMsg={showTokenMsg} tokenUsage={tokenUsage} darkMode={darkMode} />

      {/* NAVBAR */}
      <Navbar/>

      {/* Add this spacer to push content below the fixed navbar */}
      <div className="h-24 md:h-28"></div>

      {/* BUY TOKENS MODAL */}
      <BuyTokensModal
        showBuyModal={showBuyModal}
        setShowBuyModal={setShowBuyModal}
        darkMode={darkMode}
        handleBuyTokens={handleBuyTokens}
      />

      {/* MAIN HELP CONTENT */}
      <HelpHeader />
      <HelpSections />

  {/* small spacer between FAQ end and Websumes footer brand */}
  <div className="h-[69px]" aria-hidden />

  {/* FOOTER */}
  <Footer />

      {/* Cash Rain Animation */}
      <CashRain show={showCashRain && showBuyModal} count={69} />

      {/* WebsumesBot Widget */}
      <WebsumesBotWidget />
    </div>
  );
}

