import Foundation
import Ignite

struct Tags: TagPage {
    var body: some HTML {
        Text(tag.name.isEmpty ? "All tags" : tag.name)
            .font(.title1)
            .class("page-title")

        Section {
            List {
                for article in tag.articles {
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
        .class("link-list-section")
    }

    private func displayTitle(for article: Article) -> String {
        article.title.trimmingCharacters(in: CharacterSet(charactersIn: "\""))
    }

    private func year(for article: Article) -> Int {
        Calendar.current.component(.year, from: article.date)
    }
}
