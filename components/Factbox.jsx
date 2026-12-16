import { sanityLoader } from "lib/imageLoader"
import Image from "next/legacy/image"
import Link from "next/link"
import PortableText from "react-portable-text"
import { classNames, externalLinkProps, path } from "../lib/helpers"

function isEmptyBlock(block) {
    return (
        block?._type === "block" &&
        !block.listItem &&
        (block.children || []).every(
            (child) => child._type === "span" && !(child.text || "").trim(),
        )
    )
}

// Sanity content sometimes has an empty paragraph between list items, which
// splits one list into several single-item lists. Remove those empty blocks
// when the nearest non-empty blocks on both sides are list items.
function groupListItems(blocks) {
    if (!Array.isArray(blocks)) return blocks
    return blocks.filter((block, index) => {
        if (!isEmptyBlock(block)) return true
        let previous = index - 1
        while (previous >= 0 && isEmptyBlock(blocks[previous])) previous--
        let next = index + 1
        while (next < blocks.length && isEmptyBlock(blocks[next])) next++
        return !(
            blocks[previous]?.listItem &&
            blocks[previous].listItem === blocks[next]?.listItem
        )
    })
}

export default function Factbox({ title, body, image, black = false }) {
    return (
        <div className="container w-full mx-auto mt-12 site-grid">
            <div
                className={classNames(
                    "py-8 px-6 lg:px-8 col-span-full lg:col-span-6 lg:col-start-4",
                    {
                        "bg-black-full text-white": black,
                        "bg-current-theme text-black-full": !black,
                    },
                )}>
                <h3
                    className={classNames("text-lg font-bold font-display", {
                        "text-green-light": black,
                    })}>
                    {title}
                </h3>
                {body?.length && (
                    <PortableText
                        className="mt-4 space-y-4 text-base"
                        content={groupListItems(body)}
                        serializers={{
                            // Lists
                            ul: ({ children }) => (
                                <ul className="pl-5 list-disc space-y-1">
                                    {children}
                                </ul>
                            ),
                            ol: ({ children }) => (
                                <ol className="pl-5 list-decimal space-y-1">
                                    {children}
                                </ol>
                            ),
                            li: ({ children }) => <li>{children}</li>,
                            // Annotations
                            link: ({ children, url }) => (
                                <a
                                    href={url}
                                    className="underline text-green-dark"
                                    {...externalLinkProps(url)}>
                                    {children}
                                </a>
                            ),
                            internalLink: ({ slug, children }) => (
                                <Link
                                    href={path(slug?.current || "")}
                                    className="underline text-green-dark">
                                    {children}
                                </Link>
                            ),
                        }}
                    />
                )}
                {image?.asset && (
                    <div className="mt-16 md:w-3/5">
                        <div
                            className="relative w-full bg-green-light image-container"
                            style={{
                                aspectRatio: `${image.asset.metadata.dimensions.aspectRatio}`,
                            }}>
                            <Image
                                alt={title}
                                src={image.asset._id}
                                layout="fill"
                                objectFit="cover"
                                loader={sanityLoader()}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
