export const REPO_URL = 'https://github.com/peno-app/peno';
export const RELEASES_URL = `${REPO_URL}/releases`;

export const RELEASE_VERSION = '1.0.0';
export const ANDROID_RELEASE_VERSION = '1.1.0';

const releaseAsset = (name: string) =>
  `${REPO_URL}/releases/download/v${RELEASE_VERSION}/${name}`;

const androidReleaseAsset = (name: string) =>
  `${REPO_URL}/releases/download/android-v${ANDROID_RELEASE_VERSION}/${name}`;

/** macOS Apple Silicon build (published in v1.0.0). */
export const MACOS_ARM64_URL = releaseAsset(`Peno-${RELEASE_VERSION}-macos-arm64.zip`);

/**
 * macOS Intel and Windows builds are not part of the v1.0.0 release yet.
 * They fall back to the Releases page until those assets ship, then switch
 * these two to releaseAsset(`Peno-${RELEASE_VERSION}-macos-x64.zip`) and
 * releaseAsset(`Peno-${RELEASE_VERSION}-windows-x64.zip`).
 */
export const MACOS_X64_URL = RELEASES_URL;
export const WINDOWS_X64_URL = RELEASES_URL;

/** Android APK, published from its independent `android-vX.Y.Z` releases. */
export const ANDROID_APK_URL = androidReleaseAsset(
  `peno-mobile-${ANDROID_RELEASE_VERSION}-android.apk`,
);

export const IOS_TESTFLIGHT_URL = 'https://testflight.apple.com/join/pxnvTX7e';
