import Ignite

/// A warm, editorial serif theme inspired by darioamodei.com.
struct SerifTheme: Theme {
    var colorScheme: ColorScheme

    private var isDark: Bool { colorScheme == .dark }

    var accent: Color { text }
    var secondaryAccent: Color { textSecondary }
    var success: Color { text }
    var info: Color { text }
    var warning: Color { text }
    var danger: Color { text }

    var offWhite: Color { Color(hex: "#faf9f5") }
    var offBlack: Color { Color(hex: "#141413") }

    var primary: Color { text }
    var emphasis: Color { text }
    var secondary: Color { textSecondary }
    var tertiary: Color { textTertiary }

    var background: Color {
        isDark ? Color(hex: "#141413") : Color(hex: "#f5f4ee")
    }

    var secondaryBackground: Color {
        isDark ? Color(hex: "#222220") : Color(hex: "#f0eee6")
    }

    var tertiaryBackground: Color {
        isDark ? Color(hex: "#2a2a27") : Color(hex: "#e8e6dc")
    }

    var link: Color { text }
    var hoveredLink: Color { textSecondary }
    var linkDecoration: TextDecoration { .underline }
    var border: Color {
        isDark ? Color(hex: "#5e5d59") : Color(hex: "#d1cfc5")
    }

    var font: Font {
        Font(
            name: "Georgia, \"Times New Roman\", \"Iowan Old Style\", serif",
            weight: .regular,
            sources: [])
    }

    var headingFont: Font { font }

    var monospaceFont: Font {
        Font(
            name: "\"SF Mono\", ui-monospace, Menlo, Consolas, monospace",
            weight: .regular,
            sources: [])
    }

    var headingFontWeight: FontWeight { .medium }

    // Keep code blocks on a light, paper-like surface in both color schemes.
    var syntaxHighlighterTheme: HighlighterTheme { .xcodeLight }

    private var text: Color {
        isDark ? Color(hex: "#faf9f5") : Color(hex: "#141413")
    }

    private var textSecondary: Color {
        isDark ? Color(hex: "#b0aea5") : Color(hex: "#5e5d59")
    }

    private var textTertiary: Color {
        isDark ? Color(hex: "#87867f") : Color(hex: "#87867f")
    }
}
