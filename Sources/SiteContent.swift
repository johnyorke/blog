import Foundation

/// A link that appears on the homepage and on one of the collection pages.
struct SiteLink: Sendable {
    let name: String
    let url: String
    let year: String
    let description: String
}

/// Shared content used by the homepage, Projects and Games.
enum SiteContent {
    static let projects: [SiteLink] = [
        SiteLink(
            name: "Tempo Weather",
            url: "https://bsky.app/profile/did:plc:l2ivqhps4jgde4kidasaqvbw",
            year: "2013",
            description: "My first app published to the store. At it's peak it reached 10,000 downloads a day, re-gained in popularity when I added watchOS support on day 1 of the Apple Watch being available."
        ),
        SiteLink(
            name: "Chelsea FC Hospitality",
            url: "https://apps.apple.com/gb/app/chelsea-fc-hospitality/id751451886",
            year: "2014",
            description: "Worked closely with Chelsea FC to deliver an app to compliment their matchdays. Interesting project that shifted state based on real-time events (pre-match, during match, half time, post-match)."
        ),
        SiteLink(
            name: "Can't Help My Selfie for FCUK",
            url: "https://vimeo.com/94516759",
            year: "2014",
            description: "I was the lead developer for the macOS app that was hooked-up to an array of webcams which registered people's votes for a look that appears in the window display."
        ),
        SiteLink(
            name: "Interactive Window Catalogue for Finery",
            url: "https://vimeo.com/118485213",
            year: "2015",
            description: "Built a macOS app to interact with a product catalogue through the window using a Magic Leap."
        ),
        SiteLink(
            name: "Feelix",
            url: "https://artgym.com/what-if-we-could-picture-how-the-world-feels/",
            year: "2015",
            description: "Charming app that used the camera to help you capture daily images and assign emotions and colours to them. All displayed in an Instagram-like feed."
        ),
        SiteLink(
            name: "Football Whispers",
            url: "/assets/videos/football_whispers/football_whispers.mp4",
            year: "2016",
            description: "I designed and developed the app that took advantage of most corners of iOS at the time, including haptics, 3D Touch and rich push notifications, all wrapped up in a very native-feeling experience."
        ),
        SiteLink(
            name: "Easy Sleep Tracker",
            url: "https://www.noactivityapp.com",
            year: "2018",
            description: "My own app that I designed and developed to help you automatically track your sleep based on large periods of inactivity (like your watch being on your nightstand)."
        ),
        SiteLink(
            name: "Drest",
            url: "https://www.drest.com",
            year: "2019",
            description: "I spent a lot of time leading the Core team there, and continued contributing to a codebase that I started in 2016."
        )
    ]

    static let games: [SiteLink] = [
        SiteLink(
            name: "Social Distancing",
            url: "/games/social-distancing/",
            year: "2020",
            description: "A GameMaker Studio experiment from the early days of the pandemic. Keep your distance from sneezing people and collect the sought-after toilet rolls."
        ),
        SiteLink(
            name: "Pull Request",
            url: "/games/pull-request/",
            year: "2026",
            description: "You are the last human PR reviewer in an AI company. Review the deluge, find the flaws and ship yourself out of a job."
        ),
        SiteLink(
            name: "Real Quiz: The Office",
            url: "/games/real-quiz/the-office/",
            year: "2026",
            description: "Ten questions on The Office (UK), as put to Jimi Famurewa in the 2026 Celebrity Mastermind Christmas special. A simple quiz — type your answers, close enough counts."
        ),
        SiteLink(
            name: "Real Quiz: Only Fools and Horses",
            url: "/games/real-quiz/only-fools-and-horses/",
            year: "2026",
            description: "Twelve questions on Only Fools and Horses, as put to Katie Williams on Mastermind in 2022. A simple quiz — type your answers, close enough counts."
        ),
        SiteLink(
            name: "Real Quiz: Tintin",
            url: "/games/real-quiz/tintin/",
            year: "2026",
            description: "Eleven questions on the Tintin books of Hergé, as put to James Clayton on Mastermind in 2026. A simple quiz — type your answers, close enough counts."
        )
    ]
}
