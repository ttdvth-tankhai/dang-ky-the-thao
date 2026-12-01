/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import {
  detectSportAssets,
  validateAthleteCount,
  validateDelegationInfo,
  parseQuickPasteAthletes,
  calculateQuotaProgress,
  generateLocalQrSvgDataUri,
  LOCAL_SPORT_PHOTOS,
} from './utils/tournamentRules';

declare global {
  interface Window {
    TournamentRules?: {
      detectSportAssets: typeof detectSportAssets;
      validateAthleteCount: typeof validateAthleteCount;
      validateDelegationInfo: typeof validateDelegationInfo;
      parseQuickPasteAthletes: typeof parseQuickPasteAthletes;
      calculateQuotaProgress: typeof calculateQuotaProgress;
      generateLocalQrSvgDataUri: typeof generateLocalQrSvgDataUri;
      LOCAL_SPORT_PHOTOS: typeof LOCAL_SPORT_PHOTOS;
    };
  }
}

export default function App() {
  useEffect(() => {
    window.TournamentRules = {
      detectSportAssets,
      validateAthleteCount,
      validateDelegationInfo,
      parseQuickPasteAthletes,
      calculateQuotaProgress,
      generateLocalQrSvgDataUri,
      LOCAL_SPORT_PHOTOS,
    };

    const qrImg = document.getElementById('receiptQrImage') as HTMLImageElement | null;
    if (qrImg && (!qrImg.getAttribute('src') || qrImg.getAttribute('src') === '')) {
      qrImg.src = generateLocalQrSvgDataUri('DK-BD5-001');
    }
    const previewImg = document.getElementById('editSportImgPreview') as HTMLImageElement | null;
    if (previewImg && (!previewImg.getAttribute('src') || previewImg.getAttribute('src') === '')) {
      previewImg.src = LOCAL_SPORT_PHOTOS.SOCCER;
    }
  }, []);

  return null;
}
