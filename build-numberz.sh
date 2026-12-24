#!/bin/sh
# Builds the stand-alone Numberz Insight engagement proposal site (Cloudflare Pages output: numberz-site)
set -e
rm -rf numberz-site && mkdir -p numberz-site/assets
cp -r vendor fonts numberz-site/
cp *.js *.css numberz-site/
cp assets/numberz-* assets/signature.png numberz-site/assets/
cp engagement.html numberz-site/index.html
