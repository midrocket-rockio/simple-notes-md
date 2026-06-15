import { AdMobBanner, TestIds } from '@react-native-admob/admob';

const BANNER_AD_UNIT_ID = __DEV__
  ? TestIds.BANNER
  : 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY';

const INTERSTITIAL_AD_UNIT_ID = __DEV__
  ? TestIds.INTERSTITIAL
  : 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY';

export const AdMobService = {
  Banner: () => (
    <AdMobBanner
      adUnitID={BANNER_AD_UNIT_ID}
      testAdMode={__DEV__}
      size="banner"
    />
  ),

  getInterstitialAdUnitId: () => INTERSTITIAL_AD_UNIT_ID,
};

export default AdMobService;
