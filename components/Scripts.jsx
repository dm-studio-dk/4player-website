import Script from "next/script"

export default function Scripts() {
    return (
        <>
            {/* Google tag (gtag.js) - GA4 for 4-player.dk */}
            {process.env.NODE_ENV == "production" && (
                <>
                    <Script
                        strategy="lazyOnload"
                        src="https://www.googletagmanager.com/gtag/js?id=G-P846MYG8LT"
                    />
                    <Script async id="google-analytics">
                        {`
                        window.dataLayer = window.dataLayer || []
                        function gtag() {
                            dataLayer.push(arguments)
                        }
                        gtag("js", new Date())

                        gtag("config", "G-P846MYG8LT")
                        `}
                    </Script>
                    {/* Hotjar Tracking Code for 4-player.dk */}
                    <Script id="hotjar" strategy="lazyOnload">
                        {`
                        (function(h,o,t,j,a,r){
                            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                            h._hjSettings={hjid:5246357,hjsv:6};
                            a=o.getElementsByTagName('head')[0];
                            r=o.createElement('script');r.async=1;
                            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                            a.appendChild(r);
                        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
                        `}
                    </Script>
                </>
            )}
        </>
    )
}
