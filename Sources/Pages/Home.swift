import Foundation
import Ignite

struct Home: StaticPage {
    var title = "John Yorke"

    @Environment(\.articles) var articles

    var body: some HTML {
        let sorted = articles.all.sorted { $0.date > $1.date }

        Text("Writing")
            .font(.title1)
            .class("page-title")

        List {
            for article in sorted {
                ListItem {
                    Link(displayTitle(for: article), target: article)
                        .class("link-list-link")

                    Span("(\(year(for: article)))")
                        .class("link-list-note")
                }
                .class("link-list-item")
            }
        }
        .class("link-list")
    }

    private func displayTitle(for article: Article) -> String {
        article.title.trimmingCharacters(in: CharacterSet(charactersIn: "\""))
    }

    private func year(for article: Article) -> Int {
        Calendar.current.component(.year, from: article.date)
    }
}
