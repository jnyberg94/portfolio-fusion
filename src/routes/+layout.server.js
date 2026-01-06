import { getCollection } from "$lib/server/getCollection";
import { resourceCount } from "$lib/stores/resourceState";

export async function load() {
    const resources = await getCollection('youtube-resources')

    /*
    const collectionsToSort = await Promise.all([
        getCollection('company-logos'),
        getCollection('case-studies'),
        getCollection('experience')
    ])

    const sortedData = collectionsToSort.map(collection => {
        return [...collection].sort((a, b) => a.order - b.order)
    })

    const [logos, caseStudies, experience] = sortedData
    */
    const resourceCount = resources.length

    return {
        resourceCount,
        //logos,
        //caseStudies,
        //experience
    }
}