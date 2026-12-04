import Foundation
import Ignite

struct MainLayout: Layout {
    @Environment(\.page) private var page
    @Environment(\.site) private var site

    var body: some Document {
        Head {
            MetaLink(href: "/css/site.css", rel: .stylesheet)
        }

        Body {
            Section {
                Section {
                    Section {
                        Link(site.name, target: "/")
                            .class("site-name")

                        Section {
                            Link("Writing", target: "/")
                                .aria(.current, isCurrent("/") ? "page" : nil)

                            Link("About", target: "/about")
                                .aria(.current, isCurrent("/about") ? "page" : nil)

                            Link("Projects", target: "/projects")
                                .aria(.current, isCurrent("/projects") ? "page" : nil)

                            Link("Games", target: "/games")
                                .aria(.current, isCurrent("/games") ? "page" : nil)
                        }
                        .class("site-nav")
                    }
                    .class("site-header-inner")
                }
                .class("site-header")

                Section {
                    Section {
                        content
                    }
                    .class("site-container")
                }
                .class("site-main")
            }
            .class("site-wrapper")
        }
        .ignorePageGutters()
    }

    private var currentPath: String {
        page.url.path
    }

    private func isCurrent(_ path: String) -> Bool {
        if path == "/" {
            return currentPath == "/"
                || currentPath.isEmpty
                || currentPath.hasPrefix("/posts/")
                || currentPath.hasPrefix("/tags/")
        }

        return currentPath == path || currentPath.hasPrefix(path + "/")
    }
}
