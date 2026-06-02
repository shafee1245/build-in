import React from 'react';
import CertificateModal, { CertificateModalProps } from './CertificateModal';

/** Thin wrapper that forwards all CertificateModal props. */
export default function CertificateComponent(props: CertificateModalProps) {
  return <CertificateModal {...props} />;
}
