// swift-tools-version: 5.9
import PackageDescription

let package = Package(
    name: "SeiChatSDK",
    platforms: [
        .iOS(.v16)
    ],
    products: [
        .library(
            name: "SeiChatSDK",
            targets: ["SeiChatSDK"]
        )
    ],
    targets: [
        .target(
            name: "SeiChatSDK",
            path: "Sources/SeiChatSDK"
        )
    ]
)
