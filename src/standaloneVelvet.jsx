import React from 'react';
import ReactDOM from 'react-dom/client';
import VelvetBlossomInvitation from './templates/velvet-blossom/components/VelvetBlossomInvitation';
import { INVITATION_CONFIG } from './templates/velvet-blossom/data/invitationConfig';
import './templates/velvet-blossom/styles/invitation.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <VelvetBlossomInvitation
      config={INVITATION_CONFIG}
      assetBase="/images/design02"
    />
  </React.StrictMode>
);
