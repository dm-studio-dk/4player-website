// Library Helpers
export * as classNames from "classnames"

// Custom helpers
export const path = (slug) => `/${slug}`

export const isWebUrl = (url = "") => /^https?:\/\//i.test(url)

export const externalLinkProps = (url) =>
    isWebUrl(url) ? { target: "_blank", rel: "noopener noreferrer" } : {}

// Filter draft items when previewing content from Sanity
export function filterDataToSingleItem(data, preview) {
    if (!Array.isArray(data)) {
        return data
    }

    if (data.length === 1) {
        return data[0]
    }

    if (preview) {
        return data.find((item) => item._id.startsWith(`drafts.`)) || data[0]
    }

    return data[0]
}

// Production domain. Hard-coded so canonical/og URLs never point at the
// *.netlify.app host, whatever the Netlify env vars are set to.
export const SITE_URL = "https://4-player.dk"

export const fullUrl = (path = "") => {
    const cleanPath = path === "/" ? "" : path
    return `${SITE_URL}${cleanPath}`
}

// Links in Sanity content written as absolute URLs to the Netlify test host
// (or to 4-player.dk / www) become relative paths, so they stay on this site
// and are not opened as external links.
const OWN_HOSTS =
    /^(?:https?:)?\/\/(?:4player-website\.netlify\.app|(?:www\.)?4-player\.dk)(?=[/?#]|$)/i

export const normalizeHref = (href) => {
    if (typeof href !== "string") return href
    if (!OWN_HOSTS.test(href)) return href
    const rest = href.replace(OWN_HOSTS, "")
    return rest === "" ? "/" : rest
}

export const fileUrl = ({ asset } = {}, download) => {
    if (!asset) return null
    const assetId = asset._ref || asset._id
    const [_type, id, fileType] = assetId.split("-")

    const url = `/files/${id}.${fileType}`
    if (download) return url + "?dl="

    return url
}

export const formatArticleDate = (dateString) => {
    if (!dateString) return ""

    return new Date(dateString).toLocaleDateString("da-DK", {
        day: "numeric",
        month: "numeric",
        year: "numeric",
    })
}

export const getDimensions = (string) => {
    const dimensionString = string.split("-")[2]
    const [width, height] = dimensionString.split("x")

    return {
        width: Number(width),
        height: Number(height),
        aspectRatio: width / height,
    }
}

export function yearIsFirst(year, years) {
    const yearCentury = century(year.year)
    const index = years.indexOf(year)
    const prevYear = years?.[index - 1] || null

    if (prevYear && century(prevYear.year) == yearCentury) return false

    return true
}

export function onlyInCentury(year, years) {
    const yearCentury = century(year.year)
    const index = years.indexOf(year)
    const prevYear = years?.[index - 1] || null
    const nextYear = years?.[index + 1] || null

    if (prevYear && century(prevYear.year) == yearCentury) return false
    if (nextYear && century(nextYear.year) == yearCentury) return false

    return true
}

export function century(year) {
    const stringedYear = String(year)
    return `${stringedYear[0]}${stringedYear[1]}`
}

export function createCenturiesFromYears(rawYears) {
    const years = filterDrafts(rawYears)
    const yearMap = years
        .map((year) => ({ ...year, century: century(year.year) }))
        .reduce((allYears, currentYear) => {
            if (allYears[currentYear.century]) {
                allYears[currentYear.century].push(currentYear)
            } else {
                allYears[currentYear.century] = [currentYear]
            }

            return allYears
        }, {})

    const flattened = Object.entries(yearMap)
        .reduce((allItems, [century, years]) => {
            allItems.push({
                century,
                years,
            })

            return allItems
        }, [])
        .sort((a, b) => b.century - a.century)

    return flattened
}

/**
 * Filters out documents that have a draft version of them already
 *
 * @param {array} docs
 * @returns array of docs with no draft duplicates
 */
export function filterDrafts(docs = []) {
    // Add doc if it's a preview version
    // Add it only if there are no other draft (preview) versions of this document
    return docs.filter(
        (docA) => !docs.some((docB) => docB._id == `drafts.${docA._id}`),
    )
}

// Walks Sanity content and rewrites own-site absolute links to relative paths.
export const normalizeOwnLinks = (value) => {
    if (typeof value === "string") return normalizeHref(value)
    if (Array.isArray(value)) return value.map(normalizeOwnLinks)
    if (value && typeof value === "object") {
        return Object.keys(value).reduce((acc, key) => {
            acc[key] = normalizeOwnLinks(value[key])
            return acc
        }, {})
    }
    return value
}
