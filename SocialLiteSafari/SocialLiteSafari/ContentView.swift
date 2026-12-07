import SwiftUI

struct ContentView: View {
    var body: some View {
        NavigationStack {
            List {
                Section {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("SocialLite for Safari")
                            .font(.title2.bold())
                        Text("Removes Reels, Explore, YouTube Shorts, and Snapchat Spotlight directly inside Safari.")
                            .font(.subheadline)
                            .foregroundStyle(.secondary)
                    }
                    .padding(.vertical, 4)
                }

                Section("How to Enable in Safari") {
                    Label("1. Open iOS Settings → Apps → Safari → Extensions", systemImage: "gear")
                    Label("2. Enable \"SocialLite Safari\"", systemImage: "puzzlepiece.extension.fill")
                    Label("3. Set permissions to \"Allow\" for Instagram, YouTube & Snapchat", systemImage: "checkmark.shield.fill")
                    Label("4. Tap the puzzle/extensions icon in Safari anytime to toggle rules", systemImage: "slider.horizontal.3")
                }

                Section {
                    Button("Open iOS Settings") {
                        if let url = URL(string: UIApplication.openSettingsURLString) {
                            UIApplication.shared.open(url)
                        }
                    }
                }
            }
            .navigationTitle("Setup")
        }
    }
}
