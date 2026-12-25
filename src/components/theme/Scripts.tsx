"use client";
import React from "react";
import Script from "next/script";
import { ADSENSE } from "@/utils/constants";

/** Ziyaretçi sayfaya dokunmasa da reklam betikleri en geç bu sürede yüklenir. */
const FALLBACK_MS = 6000;
const EVENTS = ["scroll", "pointerdown", "touchstart", "keydown", "mousemove"] as const;

/**
 * Reklam ve Facebook betikleri ilk etkileşimde ya da en geç 6 saniyede yüklenir; ilk açılışla yarışmazlar.
 * Analytics eskisi gibi 2. saniyede başlar, ziyaret sayıları etkilenmez.
 */
const Scripts = () => {
  const [analytics, setAnalytics] = React.useState(false);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const start = () => setReady(true);
    const timer = setTimeout(start, FALLBACK_MS);
    const analyticsTimer = setTimeout(() => setAnalytics(true), 2000);
    EVENTS.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    return () => {
      clearTimeout(timer);
      clearTimeout(analyticsTimer);
      EVENTS.forEach((e) => window.removeEventListener(e, start));
    };
  }, []);

  return (
    <>
      {/* <Script
        strategy="lazyOnload"
        id="google-news"
        src="https://news.google.com/swg/js/v1/swg-basic.js"
      />
      <Script strategy="lazyOnload" id="google-news-script">
        {`
          (self.SWG_BASIC = self.SWG_BASIC || []).push( basicSubscriptions => {
            basicSubscriptions.init({
              type: "NewsArticle",
              isPartOfType: ["Product"],
              isPartOfProductId: "CAowkNq1DA:openaccess",
              clientOptions: { theme: "light", lang: "tr" },
            });
          });
        `}
      </Script> */}

      {ready && <Script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE.client}`}
        crossOrigin="anonymous"
      />}
      {analytics && <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-NX6P3CKR55"
        strategy="lazyOnload"
        id="google-analytics-script"
      />
      <Script strategy="lazyOnload" id="google-analytics">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-NX6P3CKR55');
          console.log('loaded google analytics');
        `}
      </Script>
      </>}

      {ready && <>
      <Script strategy="lazyOnload" id="pixel">
        {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '526062079923527');
        fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=526062079923527&ev=PageView&noscript=1"
        />
      </noscript>
      </>}
    </>
  );
};

export default Scripts;
