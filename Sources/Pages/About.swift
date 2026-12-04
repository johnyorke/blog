import Foundation
import Ignite

struct About: StaticPage {
    var title = "About"
    var path = "about"

    var body: some HTML {
        Text("About")
            .font(.title1)
            .class("page-title")

        Section {
            Text("I have been an iOS engineer since 2013. This site is where I write about software development, design and the things I'm making.")

            Text {
                "The views and code-quality presented on this site are not reflective of my "
                Link("current employer", target: "http://www.monzo.com")
                "."
            }
        }
        .class("rich-text")
    }
}
