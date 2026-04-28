import Foundation
import UIKit
#if canImport(React)
import React
#endif

final class SeiChatReactNativeBridge {
    static let shared = SeiChatReactNativeBridge()

    #if canImport(React)
    private var bridge: RCTBridge?
    #endif

    private init() {}

    func initializeBridgeIfNeeded() {
        #if canImport(React)
        guard bridge == nil else { return }

        guard let bundleURL = resolveBundleURL() else {
            assertionFailure("main.jsbundle not found in SeiChatSDK resources")
            return
        }

        bridge = RCTBridge(bundleURL: bundleURL, moduleProvider: nil, launchOptions: nil)
        #endif
    }

    func makeChatViewController(initialProps: [String: Any]) -> UIViewController {
        #if canImport(React)
        initializeBridgeIfNeeded()

        guard let bridge else {
            let fallback = UIViewController()
            fallback.view.backgroundColor = .systemBackground
            return fallback
        }

        let rootView = RCTRootView(
            bridge: bridge,
            moduleName: "SeiChatEmbeddedApp",
            initialProperties: initialProps
        )
        rootView.backgroundColor = .systemBackground

        let vc = UIViewController()
        vc.view = rootView
        return vc
        #else
        let fallback = UIViewController()
        fallback.view.backgroundColor = .systemBackground

        let label = UILabel()
        label.translatesAutoresizingMaskIntoConstraints = false
        label.text = "React Native runtime is unavailable in this build."
        label.textAlignment = .center
        label.numberOfLines = 0
        fallback.view.addSubview(label)

        NSLayoutConstraint.activate([
            label.centerXAnchor.constraint(equalTo: fallback.view.centerXAnchor),
            label.centerYAnchor.constraint(equalTo: fallback.view.centerYAnchor),
            label.leadingAnchor.constraint(greaterThanOrEqualTo: fallback.view.leadingAnchor, constant: 20),
            label.trailingAnchor.constraint(lessThanOrEqualTo: fallback.view.trailingAnchor, constant: -20)
        ])
        return fallback
        #endif
    }

    private func resolveBundleURL() -> URL? {
        let candidateBundles: [Bundle] = [
            Bundle(for: SeiChatSDK.self),
            Bundle.main
        ]

        for bundle in candidateBundles {
            if let url = bundle.url(forResource: "main", withExtension: "jsbundle") {
                return url
            }
        }

        return nil
    }
}
