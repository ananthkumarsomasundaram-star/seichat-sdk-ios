Pod::Spec.new do |s|
  s.name             = 'SeiChatSDK'
  s.version          = '0.1.0'
  s.summary          = 'Sei Chat iOS SDK'
  s.description      = 'Sei Chat iOS SDK distributed via CocoaPods.'
  s.homepage         = 'https://example.com/seichat-sdk-ios'
  s.license          = { :type => 'MIT', :text => 'MIT' }
  s.author           = { 'Sei Team' => 'dev@sei.com' }
  s.platform         = :ios, '16.0'
  s.swift_version    = '5.0'
  s.source           = { :git => 'https://example.com/seichat-sdk-ios.git', :tag => s.version.to_s }

  s.source_files     = 'Sources/SeiChatSDK/**/*.{swift,h,m}'
  s.resources        = ['RNCore/ios/main.jsbundle', 'RNCore/ios/assets/**/*']
  s.requires_arc     = true

  s.dependency 'React-Core'
  s.dependency 'React-RCTAppDelegate'
end
