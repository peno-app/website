export const REPO_URL = 'https://github.com/peno-app/peno';
export const RELEASES_URL = `${REPO_URL}/releases`;

export const RELEASE_VERSION = '1.3.0';
export const ANDROID_RELEASE_VERSION = '1.3.0';

const releaseAsset = (name: string) =>
  `${REPO_URL}/releases/download/v${RELEASE_VERSION}/${name}`;

const androidReleaseAsset = (name: string) =>
  `${REPO_URL}/releases/download/android-v${ANDROID_RELEASE_VERSION}/${name}`;

/** macOS Apple Silicon build (published in v1.0.0). */
export const MACOS_ARM64_URL = releaseAsset(`Peno-${RELEASE_VERSION}-macos-aarch64.zip`);
export const MACOS_X64_URL = releaseAsset(`Peno-${RELEASE_VERSION}-macos-x86_64.zip`);
export const WINDOWS_X64_URL = releaseAsset(`Peno-${RELEASE_VERSION}-windows-x86_64.zip`);
export const LINUX_X64_URL = releaseAsset(`Peno-${RELEASE_VERSION}-linux-x86_64.tar.gz`);

/** Android APK, published from its independent `android-vX.Y.Z` releases. */
export const ANDROID_APK_URL = androidReleaseAsset(
  `peno-mobile-${ANDROID_RELEASE_VERSION}-android.apk`,
);

export const IOS_TESTFLIGHT_URL = 'https://testflight.apple.com/join/pxnvTX7e';
