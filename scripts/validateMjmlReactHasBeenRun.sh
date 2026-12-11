#!/bin/bash
set -e
npm run generate
git diff --exit-code HEAD -- src/mjml src/ambient.d.ts src/.gitattributes
