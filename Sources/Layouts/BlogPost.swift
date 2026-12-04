import Foundation
import Ignite

struct BlogPost: ArticlePage {
    var body: some HTML {
        Link("← Writing", target: "/")
            .class("article-back")

        Text(displayTitle)
            .font(.title1)
            .class("article-title")

        if let subtitle = article.subtitle {
            Text(subtitle)
                .class("article-subtitle")
        }

        Text(article.date.formatted(date: .long, time: .omitted))
            .class("article-date")

        Section {
            article.text
        }
        .class("rich-text")

        if let tagLinks = article.tagLinks() {
            Section {
                Span("Tagged")
                    .class("article-tags-label")

                for link in tagLinks {
                    link
                }
            }
            .class("article-tags")
        }

        Section {
            Link("← Back to all writing", target: "/")
                .class("article-back")
        }
        .class("article-footer")
    }

    private var displayTitle: String {
        article.title.trimmingCharacters(in: CharacterSet(charactersIn: "\""))
    }
}
