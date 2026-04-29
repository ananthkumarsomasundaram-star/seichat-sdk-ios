import { AppRegistry, PixelRatio, Platform } from 'react-native';
import NativeSourceCode from 'react-native/Libraries/NativeModules/specs/NativeSourceCode';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const resolveAssetSource = require('react-native/Libraries/Image/resolveAssetSource');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { pickScale } = require('react-native/Libraries/Image/AssetUtils');
import App from '../App';

/**
 * CocoaPods "Copy Pods Resources" copies each file into the app bundle root (basename only).
 * Metro still resolves PNGs as `.../assets/assets/images/chip-1.png`, so images 404.
 * Rewrite only those nested paths to `.../chip-1.png` next to `main.jsbundle`.
 */
if (Platform.OS === 'ios') {
  resolveAssetSource.addCustomSourceTransformer((resolver: {
    isLoadedFromServer: () => boolean;
    isLoadedFromFileSystem: () => boolean;
    defaultAsset: () => { uri?: string; scale?: number; width?: number; height?: number };
    asset: { name: string; type: string; scales: number[] };
  }) => {
    if (resolver.isLoadedFromServer()) {
      return null;
    }
    if (!resolver.isLoadedFromFileSystem()) {
      return null;
    }
    const def = resolver.defaultAsset();
    if (!def?.uri?.includes('assets/assets/images/')) {
      return null;
    }
    const scriptURL = NativeSourceCode.getConstants?.()?.scriptURL as string | undefined;
    if (!scriptURL?.startsWith('file:')) {
      return null;
    }
    const baseDir = scriptURL.slice(0, scriptURL.lastIndexOf('/') + 1);
    const asset = resolver.asset;
    const scale = pickScale(asset.scales, PixelRatio.get());
    const scaleSuffix = scale === 1 ? '' : '@' + scale + 'x';
    const fileName = `${asset.name}${scaleSuffix}.${asset.type}`;
    return {
      ...def,
      uri: `${baseDir}${fileName}`,
      scale,
    };
  });
}

const APP_NAME = 'SeiChatEmbeddedApp';
AppRegistry.registerComponent(APP_NAME, () => App);
