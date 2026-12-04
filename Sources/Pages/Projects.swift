import Foundation
import Ignite

struct Projects: StaticPage {
    var title = "Projects"
    var path = "projects"

    var body: some HTML {
        Text("Projects")
            .font(.title1)
            .class("page-title")

        Text("A selection of products and experiments I've designed, built and shipped over the years.")
            .class("page-lead")

        for project in SiteContent.projects {
            Section {
                Text {
                    Link(project.name, target: project.url)
                    " "
                    Span("(\(project.year))")
                        .class("project-note")
                }
                .font(.title3)
                .class("project-title")

                Text(project.description)
                    .class("project-description")
            }
            .class("project")
        }
    }
}
