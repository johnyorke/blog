import Foundation
import Ignite

@main
struct IgniteWebsite {
    static func main() async {
        var site = JohnYorkeSite()

        do {
            try await site.publish()
        } catch {
            print(error.localizedDescription)
        }
    }
}

struct JohnYorkeSite: Site {
    var name = "John Yorke"
    var titleSuffix = ""
    var url = URL(static: "https://www.johnyorke.me")
    var author = "John Yorke"

    var homePage = Home()
    var tagPage = Tags()
    var layout = MainLayout()
    var lightTheme: (any Theme)? = SerifTheme(colorScheme: .light)
    var darkTheme: (any Theme)? = SerifTheme(colorScheme: .dark)
    var staticPages: [any StaticPage] = [About(), Projects(), Games()]
    var articlePages: [any ArticlePage] = [BlogPost()]
    var feedConfiguration = FeedConfiguration(mode: .full, contentCount: 20)
    var syntaxHighlighterConfiguration = SyntaxHighlighterConfiguration(languages: [.swift])
    var prettifyHTML = false
}
