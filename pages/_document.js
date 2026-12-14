import { Head, Html, Main, NextScript } from "next/document"

export default function Document() {
    return (
        <Html lang="da">
            <Head>
                <script
                    id="Cookiebot"
                    src="https://consent.cookiebot.com/uc.js"
                    data-cbid="a244c7d2-1db0-4a80-89c9-214ff000c6ab"
                    data-blockingmode="auto"
                    type="text/javascript"
                />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    )
}
