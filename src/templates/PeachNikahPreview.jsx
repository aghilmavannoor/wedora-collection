import React from 'react';
import ExternalLivePreview from '../components/shared/ExternalLivePreview';

/**
 * Design 01 — Peach Nikah
 * Connects directly to the independent existing wedding invitation site:
 * https://sinannasleena-peach.vercel.app/
 */
export default function PeachNikahPreview({ externalUrl }) {
  return (
    <ExternalLivePreview
      externalUrl={externalUrl}
      hostLabel="sinannasleena-peach.vercel.app"
      iframeTitle="Design 01 — Peach Nikah Live Wedding Invitation"
      loadingText="Opening Peach Nikah Experience..."
      backgroundColor="#FAF7F2"
      barBg="rgba(252, 246, 241, 0.97)"
      barBorderColor="rgba(201, 168, 76, 0.42)"
      barTextColor="#4A2731"
      accentColor="#B68A3E"
      badgeBtnGradient="linear-gradient(135deg, #D2A863, #A37A32)"
      badgeBtnTextColor="#FFFDF8"
    />
  );
}
