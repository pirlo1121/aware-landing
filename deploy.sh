#!/usr/bin/env bash
set -euo pipefail

BUCKET="tu-astro-mind-mirror"
DISTRIBUTION_ID="EBQ18F7ZWPFSX"

echo "==> Instalando dependencias"
npm install

echo "==> Build del proyecto (astro build)"
npm run build

echo "==> Subiendo assets con hash (_astro/) con cache inmutable"
aws s3 sync dist/_astro/ "s3://${BUCKET}/_astro/" \
  --cache-control "public,max-age=31536000,immutable"

echo "==> Subiendo el resto de dist/ (HTML) con revalidación"
aws s3 sync dist/ "s3://${BUCKET}" --delete \
  --exclude "_astro/*" \
  --cache-control "public,max-age=0,must-revalidate"

echo "==> Invalidando cache de CloudFront (${DISTRIBUTION_ID})"
aws cloudfront create-invalidation --distribution-id "${DISTRIBUTION_ID}" --paths "/*"

echo "==> Deploy completado"
