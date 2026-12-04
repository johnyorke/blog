import Foundation
import Ignite

struct Games: StaticPage {
    var title = "Games"
    var path = "games"

    var body: some HTML {
        Text("Games")
            .font(.title1)
            .class("page-title")

        Text("A couple of small games I've made that you can play in the browser.")
            .class("page-lead")

        for game in SiteContent.games {
            Section {
                Text {
                    Link(game.name, target: game.url)
                    " "
                    Span("(\(game.year))")
                        .class("project-note")
                }
                .font(.title3)
                .class("project-title")

                Text(game.description)
                    .class("project-description")
            }
            .class("project")
        }
    }
}
