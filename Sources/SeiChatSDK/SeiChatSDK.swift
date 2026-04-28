import Foundation
import UIKit

public final class SeiChatSDK {
    public static let shared = SeiChatSDK()

    private init() {}

    public func initialize() {
        SeiChatReactNativeBridge.shared.initializeBridgeIfNeeded()
    }

    public func makeViewController(initialProps: [String: Any]) -> UIViewController {
        SeiChatReactNativeBridge.shared.makeChatViewController(initialProps: initialProps)
    }
}
