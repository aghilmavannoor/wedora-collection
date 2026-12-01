import React from 'react';
import ExternalLivePreview from '../components/shared/ExternalLivePreview';

/**
 * Design 02 — Royal Nikah
 * Connects directly to the independent existing wedding invitation site:
 * https://irfanweddingfinu.vercel.app/
 */
export default function RoyalNikahPreview({ externalUrl }) {
  return (
    <ExternalLivePreview
      externalUrl={externalUrl}
      hostLabel="irfanweddingfinu.vercel.app"
      iframeTitle="Design 02 — Royal Nikah Live Wedding Invitation"
      loadingText="Opening Royal Nikah Experience..."
      backgroundColor="radial-gradient(circle at center, #3E0F1A 0%, #160409 100%)"
      barBg="rgba(30, 7, 12, 0.96)"
      barBorderColor="rgba(197, 160, 89, 0.4)"
      barTextColor="#F2DFB4"
      accentColor="#D7B26A"
      badgeBtnGradient="linear-gradient(135deg, #C5A059, #8F6B23)"
      badgeBtnTextColor="#FFFDF8"
    />
  );
}
